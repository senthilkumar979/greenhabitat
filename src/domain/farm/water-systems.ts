/** Batch 17: water quality, treatment separation, fertigation and wastewater readiness. No limits or approvals are inferred; inputs default to null. */
export type WaterServiceClass = 'potable' | 'livestock' | 'irrigation' | 'aquaculture' | 'cleaning'
export type WaterQualitySample = { ph:number|null; electricalConductivityUsCm:number|null; turbidityNtu:number|null; totalDissolvedSolidsMgL:number|null; hardnessMgLAsCaco3:number|null; ironMgL:number|null; manganeseMgL:number|null; eColiCfuPer100mL:number|null }
const emptySample = ():WaterQualitySample => ({ph:null,electricalConductivityUsCm:null,turbidityNtu:null,totalDissolvedSolidsMgL:null,hardnessMgLAsCaco3:null,ironMgL:null,manganeseMgL:null,eColiCfuPer100mL:null})
export const WATER_SERVICE_CLASSES:WaterServiceClass[]=['potable','livestock','irrigation','aquaculture','cleaning']
export const WATER_QUALITY_INPUTS:Record<WaterServiceClass,WaterQualitySample>={potable:emptySample(),livestock:emptySample(),irrigation:emptySample(),aquaculture:emptySample(),cleaning:emptySample()}
export const WATER_TREATMENT_PATHS:Record<WaterServiceClass,string[]> = {
 potable:['source protection and raw-water sampling','clarification / filtration selected from analysis','validated disinfection and protected storage','routine microbiological and chemical verification'],
 livestock:['dedicated source branch and protected storage','sediment / iron / hardness treatment only where analysis requires','validated disinfection where indicated','accessible drinkers and routine monitoring'],
 irrigation:['source-specific screening and solids removal','media / disc / screen filtration selected for source and emitter','precipitate or biological-fouling treatment only where analysis requires','pressure regulation, flushing and monitored distribution'],
 aquaculture:['source and pond baseline testing','species-specific conditioning and aeration strategy','controlled make-up water introduction','scheduled dissolved-oxygen and water-quality monitoring'],
 cleaning:['dedicated non-potable service where permitted','solids removal and treatment matched to cleaning chemistry and end use','backflow-protected distribution','segregated wash-water collection'],
}
export type FertigationReadinessInputs={stockTankCount:number|null;injectionDevice:'venturi'|'dosing-pump'|null;injectionRateLitresPerHour:number|null;backflowProtectionConfirmed:boolean|null;nonReturnValveConfirmed:boolean|null;flowInterlockConfirmed:boolean|null;flushProcedureConfirmed:boolean|null;chemicalStorageSegregationConfirmed:boolean|null}
export const FERTIGATION_INPUTS:FertigationReadinessInputs={stockTankCount:null,injectionDevice:null,injectionRateLitresPerHour:null,backflowProtectionConfirmed:null,nonReturnValveConfirmed:null,flowInterlockConfirmed:null,flushProcedureConfirmed:null,chemicalStorageSegregationConfirmed:null}
export function auditFertigation(inputs:FertigationReadinessInputs=FERTIGATION_INPUTS){
 const missing=(Object.keys(inputs) as Array<keyof FertigationReadinessInputs>).filter(k=>inputs[k]===null),issues:string[]=[]
 if(inputs.stockTankCount!==null&&(!Number.isInteger(inputs.stockTankCount)||inputs.stockTankCount<=0))issues.push('Stock-tank count must be a positive integer.')
 if(inputs.injectionRateLitresPerHour!==null&&inputs.injectionRateLitresPerHour<=0)issues.push('Injection rate must be greater than zero.')
 if(inputs.backflowProtectionConfirmed===false)issues.push('Backflow protection is not confirmed.')
 if(inputs.nonReturnValveConfirmed===false)issues.push('A non-return valve is not confirmed.')
 if(inputs.flowInterlockConfirmed===false)issues.push('A flow interlock is not confirmed.')
 if(inputs.flushProcedureConfirmed===false)issues.push('A controlled flushing procedure is not confirmed.')
 if(inputs.chemicalStorageSegregationConfirmed===false)issues.push('Fertiliser stock storage segregation is not confirmed.')
 return {status:missing.length?'incomplete' as const:issues.length?'attention' as const:'screening-only' as const,missing,issues,screeningChecksPass:missing.length===0&&issues.length===0}
}
export const WASTEWATER_STREAMS=[
 {id:'livestock-washdown',label:'Livestock manure and yard washdown',route:'Segregate solids and liquids; screen / separate solids; send liquids to designed treatment and contained storage. Compost, biogas or land application requires process design and approval.'},
 {id:'domestic-sewage',label:'Domestic sewage',route:'Dedicated sanitary collection and approved sewage treatment / disposal. Never route to pond, storm drain or untreated irrigation.'},
 {id:'poultry-litter',label:'Poultry litter and leachate',route:'Covered dry litter storage; collect leachate separately for designed treatment. Composting requires moisture, pathogen and runoff controls.'},
 {id:'aquaculture-discharge',label:'Aquaculture discharge and sludge',route:'Dedicated solids capture, sludge handling and treatment. No automatic return to fish pond or reuse on edible crops.'},
 {id:'filter-backwash',label:'Filter backwash and flush water',route:'Collect separately; settle / filter solids and assess treatment before permitted discharge or reuse.'},
 {id:'irrigation-runoff',label:'Irrigation runoff and chemical rinse',route:'Separate clean stormwater from nutrient-, sediment- or chemical-bearing runoff; capture and assess before reuse or discharge.'},
] as const
export type WastewaterStreamInput={volumeLitresPerDay:number|null;treatmentRouteConfirmed:boolean|null;dischargeOrReuseApprovalConfirmed:boolean|null}
export const WASTEWATER_INPUTS:Record<typeof WASTEWATER_STREAMS[number]['id'],WastewaterStreamInput>={
 'livestock-washdown':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
 'domestic-sewage':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
 'poultry-litter':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
 'aquaculture-discharge':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
 'filter-backwash':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
 'irrigation-runoff':{volumeLitresPerDay:null,treatmentRouteConfirmed:null,dischargeOrReuseApprovalConfirmed:null},
}
export function auditWastewater(inputs:typeof WASTEWATER_INPUTS=WASTEWATER_INPUTS){
 const missing=WASTEWATER_STREAMS.flatMap(stream=>(Object.keys(inputs[stream.id]) as Array<keyof WastewaterStreamInput>).filter(k=>inputs[stream.id][k]===null).map(k=>stream.id+'.'+k))
 const invalidVolumes=WASTEWATER_STREAMS.filter(stream=>inputs[stream.id].volumeLitresPerDay!==null&&inputs[stream.id].volumeLitresPerDay!<0).map(stream=>stream.id)
 return {status:missing.length?'incomplete' as const:invalidVolumes.length?'invalid' as const:'screening-only' as const,missing,invalidVolumes,streamCount:WASTEWATER_STREAMS.length}
}
export function auditWaterQuality(inputs:Record<WaterServiceClass,WaterQualitySample>=WATER_QUALITY_INPUTS){
 const missingByService=WATER_SERVICE_CLASSES.map(service=>({service,missing:(Object.keys(inputs[service]) as Array<keyof WaterQualitySample>).filter(k=>inputs[service][k]===null||!Number.isFinite(inputs[service][k] as number))}))
 return {status:missingByService.some(x=>x.missing.length)?'incomplete' as const:'samples-entered' as const,missingParameterCount:missingByService.reduce((n,x)=>n+x.missing.length,0),missingByService,note:'No pass/fail judgement is made; acceptance limits must come from applicable end-use requirements and accredited laboratory interpretation.'}
}
