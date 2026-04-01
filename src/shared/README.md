# shared

Improved copy of the current shared layer.

What is already better here:
- separate public API via shared/ui, shared/config, shared/types
- root barrel is smaller and safer
- domain-aware component EmkPatientSummaryCard is no longer part of shared/index.ts

Next improvement:
- move EmkPatientSummaryCard physically from shared/components to widgets/patient-summary
- review TabbedTableSection and TableToolbar placement if they stay domain-aware
