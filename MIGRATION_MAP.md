# Migration map

Current codebase to target FSD slices:
- src/app/PageShell/* -> fsd/src/widgets/shell/*
- src/shared/components/EmkPatientSummaryCard.tsx -> fsd/src/widgets/patient-summary/*
- src/pages/registration/RegistrationMedicalDocumentsPage.tsx -> fsd/src/pages/registration-medical-documents/*
- src/pages/registration/tabs/MedicalDocumentsTab.tsx -> fsd/src/widgets/registration-medical-documents/*
- src/pages/registration/tabs/AllVisitsTab.tsx -> fsd/src/widgets/registration-medical-documents/*
- src/pages/registration/RegistrationVisitsPage/* -> fsd/src/pages/registration-visits/* and fsd/src/widgets/registration-visits-scheduler/*
- src/pages/registration/QueuePage/* -> fsd/src/pages/registration-queue/*, fsd/src/widgets/registration-queue-board/*, fsd/src/features/move-queue-appointment/*
- src/pages/registration/DoctorVisitPage/* -> fsd/src/pages/doctor-visit/*, fsd/src/widgets/doctor-visit-map/*, fsd/src/features/add-home-visit/*
- src/pages/registration/types/visit.ts -> fsd/src/entities/visit/*
- src/pages/registration/types/medicalDocumentRow.ts -> fsd/src/entities/medical-document/*
- src/pages/registration/QueuePage/queue.types.ts -> fsd/src/entities/appointment/*
- src/pages/registration/DoctorVisitPage/visits.types.ts -> fsd/src/entities/home-visit/*
