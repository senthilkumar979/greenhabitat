import type { Dispatch, SetStateAction } from 'react'
import type { EnergyInputs } from '../domain/farm/energy'
import type { WaterAvailabilityInputs } from '../domain/farm/water-availability'
import type { DailyWaterInputs } from '../domain/farm/water-demand'
import type { HerdScenario } from '../domain/types'

interface ReadinessInputsFormProps {
  scenario: HerdScenario
  setScenario: Dispatch<SetStateAction<HerdScenario>>
  waterDemandInputs: DailyWaterInputs
  setWaterDemandInputs: Dispatch<SetStateAction<DailyWaterInputs>>
  waterAvailabilityInputs: WaterAvailabilityInputs
  setWaterAvailabilityInputs: Dispatch<SetStateAction<WaterAvailabilityInputs>>
  energyInputs: EnergyInputs
  setEnergyInputs: Dispatch<SetStateAction<EnergyInputs>>
}

function NumberField({
  label,
  value,
  onChange,
  step = '1',
}: {
  label: string
  value: number | null
  onChange: (value: number | null) => void
  step?: string
}) {
  return (
    <label className="readiness-field">
      <span>{label}</span>
      <input
        type="number"
        step={step}
        value={value ?? ''}
        onChange={event => {
          const next = event.target.value
          onChange(next === '' ? null : Number(next))
        }}
      />
    </label>
  )
}

export function ReadinessInputsForm({
  scenario,
  setScenario,
  waterDemandInputs,
  setWaterDemandInputs,
  waterAvailabilityInputs,
  setWaterAvailabilityInputs,
  energyInputs,
  setEnergyInputs,
}: ReadinessInputsFormProps) {
  return (
    <div className="readiness-inputs">
      <div className="readiness-inputs-head">
        <strong>Project inputs</strong>
        <span>Editable screening values · leave blank to keep status incomplete</span>
      </div>
      <div className="readiness-inputs-grid">
        <fieldset>
          <legend>Herd scenario</legend>
          <NumberField label="Cows" value={scenario.cows} onChange={v => setScenario(s => ({ ...s, cows: v ?? 0 }))}/>
          <NumberField label="Goats" value={scenario.goats} onChange={v => setScenario(s => ({ ...s, goats: v ?? 0 }))}/>
          <NumberField label="Hens" value={scenario.hens} onChange={v => setScenario(s => ({ ...s, hens: v ?? 0 }))}/>
          <NumberField label="Fish" value={scenario.fish} onChange={v => setScenario(s => ({ ...s, fish: v ?? 0 }))}/>
        </fieldset>
        <fieldset>
          <legend>Water demand</legend>
          <NumberField label="Cattle L/head/day" value={waterDemandInputs.cattleLitresPerHeadDay} step="0.1" onChange={v => setWaterDemandInputs(s => ({ ...s, cattleLitresPerHeadDay: v }))}/>
          <NumberField label="Goat L/head/day" value={waterDemandInputs.goatLitresPerHeadDay} step="0.1" onChange={v => setWaterDemandInputs(s => ({ ...s, goatLitresPerHeadDay: v }))}/>
          <NumberField label="Hen L/hen/day" value={waterDemandInputs.henLitresPerHeadDay} step="0.01" onChange={v => setWaterDemandInputs(s => ({ ...s, henLitresPerHeadDay: v }))}/>
          <NumberField label="Fish make-up L/day" value={waterDemandInputs.fishSystemMakeupLitresPerDay} onChange={v => setWaterDemandInputs(s => ({ ...s, fishSystemMakeupLitresPerDay: v }))}/>
          <NumberField label="Irrigation L/day" value={waterDemandInputs.irrigationLitresPerDay} onChange={v => setWaterDemandInputs(s => ({ ...s, irrigationLitresPerDay: v }))}/>
          <NumberField label="Cleaning L/day" value={waterDemandInputs.cleaningLitresPerDay} onChange={v => setWaterDemandInputs(s => ({ ...s, cleaningLitresPerDay: v }))}/>
          <NumberField label="Storage reserve days" value={waterDemandInputs.storageReserveDays} step="0.5" onChange={v => setWaterDemandInputs(s => ({ ...s, storageReserveDays: v }))}/>
        </fieldset>
        <fieldset>
          <legend>Water availability</legend>
          <NumberField label="Roof catchment m²" value={waterAvailabilityInputs.roofCatchmentAreaM2} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, roofCatchmentAreaM2: v }))}/>
          <NumberField label="Annual rainfall mm" value={waterAvailabilityInputs.annualRainfallMm} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, annualRainfallMm: v }))}/>
          <NumberField label="Runoff coeff. 0–1" value={waterAvailabilityInputs.runoffCoefficient} step="0.01" onChange={v => setWaterAvailabilityInputs(s => ({ ...s, runoffCoefficient: v }))}/>
          <NumberField label="Collection eff. 0–1" value={waterAvailabilityInputs.collectionEfficiency} step="0.01" onChange={v => setWaterAvailabilityInputs(s => ({ ...s, collectionEfficiency: v }))}/>
          <NumberField label="First-flush loss %" value={waterAvailabilityInputs.firstFlushLossPercent} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, firstFlushLossPercent: v }))}/>
          <NumberField label="Storage m³" value={waterAvailabilityInputs.rainwaterStorageCapacityM3} step="0.1" onChange={v => setWaterAvailabilityInputs(s => ({ ...s, rainwaterStorageCapacityM3: v }))}/>
          <NumberField label="Borewell L/day" value={waterAvailabilityInputs.borewellYieldLitresPerDay} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, borewellYieldLitresPerDay: v }))}/>
          <NumberField label="External L/day" value={waterAvailabilityInputs.externalSupplyLitresPerDay} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, externalSupplyLitresPerDay: v }))}/>
          <NumberField label="Dry-season avail. %" value={waterAvailabilityInputs.drySeasonAvailabilityPercent} onChange={v => setWaterAvailabilityInputs(s => ({ ...s, drySeasonAvailabilityPercent: v }))}/>
        </fieldset>
        <fieldset>
          <legend>Energy (daily envelope)</legend>
          <NumberField label="Campus kWh/day" value={energyInputs.campusDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, campusDailyKwh: v }))}/>
          <NumberField label="Residence kWh/day" value={energyInputs.residenceDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, residenceDailyKwh: v }))}/>
          <NumberField label="Irrigation pumps kWh/day" value={energyInputs.irrigationPumpsDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, irrigationPumpsDailyKwh: v }))}/>
          <NumberField label="Aquaculture kWh/day" value={energyInputs.aquacultureAerationDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, aquacultureAerationDailyKwh: v }))}/>
          <NumberField label="Livestock kWh/day" value={energyInputs.livestockDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, livestockDailyKwh: v }))}/>
          <NumberField label="Poultry kWh/day" value={energyInputs.poultryDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, poultryDailyKwh: v }))}/>
          <NumberField label="Utilities kWh/day" value={energyInputs.utilitiesDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, utilitiesDailyKwh: v }))}/>
          <NumberField label="Cold storage kWh/day" value={energyInputs.coldStorageDailyKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, coldStorageDailyKwh: v }))}/>
          <NumberField label="Peak demand kW" value={energyInputs.coincidentPeakDemandKw} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, coincidentPeakDemandKw: v }))}/>
          <NumberField label="PV kWp" value={energyInputs.solarPvCapacityKwp} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, solarPvCapacityKwp: v }))}/>
          <NumberField label="PV yield kWh/kWp/day" value={energyInputs.pvSpecificYieldKwhPerKwpDay} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, pvSpecificYieldKwhPerKwpDay: v }))}/>
          <NumberField label="PV performance ratio" value={energyInputs.pvPerformanceRatio} step="0.01" onChange={v => setEnergyInputs(s => ({ ...s, pvPerformanceRatio: v }))}/>
          <NumberField label="Inverter AC kW" value={energyInputs.inverterAcRatingKw} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, inverterAcRatingKw: v }))}/>
          <NumberField label="Direct PV use %" value={energyInputs.directPvSelfConsumptionPercent} onChange={v => setEnergyInputs(s => ({ ...s, directPvSelfConsumptionPercent: v }))}/>
          <NumberField label="Battery usable kWh" value={energyInputs.batteryUsableCapacityKwh} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, batteryUsableCapacityKwh: v }))}/>
          <NumberField label="Battery delivery kWh/day" value={energyInputs.plannedBatteryDischargeKwhPerDay} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, plannedBatteryDischargeKwhPerDay: v }))}/>
          <NumberField label="Battery max discharge kW" value={energyInputs.batteryMaxDischargeKw} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, batteryMaxDischargeKw: v }))}/>
          <NumberField label="Discharge window h" value={energyInputs.batteryDischargeWindowHours} step="0.5" onChange={v => setEnergyInputs(s => ({ ...s, batteryDischargeWindowHours: v }))}/>
          <NumberField label="Round-trip eff. %" value={energyInputs.batteryRoundTripEfficiencyPercent} onChange={v => setEnergyInputs(s => ({ ...s, batteryRoundTripEfficiencyPercent: v }))}/>
          <NumberField label="Battery reserve %" value={energyInputs.batteryReservePercent} onChange={v => setEnergyInputs(s => ({ ...s, batteryReservePercent: v }))}/>
          <NumberField label="Grid import capacity kW" value={energyInputs.gridImportCapacityKw} step="0.1" onChange={v => setEnergyInputs(s => ({ ...s, gridImportCapacityKw: v }))}/>
          <NumberField label="Import tariff /kWh" value={energyInputs.gridImportTariffPerKwh} step="0.01" onChange={v => setEnergyInputs(s => ({ ...s, gridImportTariffPerKwh: v }))}/>
          <NumberField label="Export credit /kWh" value={energyInputs.gridExportTariffPerKwh} step="0.01" onChange={v => setEnergyInputs(s => ({ ...s, gridExportTariffPerKwh: v }))}/>
        </fieldset>
      </div>
    </div>
  )
}
