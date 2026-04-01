import { useMemo, useState } from 'react';

import { DoctorVisitPage } from '../pages/doctor-visit';
import { RegistrationMedicalDocumentsPage } from '../pages/registration-medical-documents';
import { QueuePage } from '../pages/registration-queue';
import { RegistrationVisitsPage } from '../pages/registration-visits';
import { AppThemeProvider } from '../shared';
import {
  SHELL_NAV_DEFAULT_ID,
  SHELL_NAV_SECTIONS,
} from '../widgets/shell/model/constants';
import { PageShell } from '../widgets/shell/ui/PageShell';

export function App() {
  const [activePageId, setActivePageId] = useState<string>(SHELL_NAV_DEFAULT_ID);

  const page = useMemo(() => {
    switch (activePageId) {
      case 'registration-medical-documents':
        return <RegistrationMedicalDocumentsPage />;
      case 'registration-visits':
        return <RegistrationVisitsPage />;
      case 'doctor-visit':
        return <DoctorVisitPage />;
      case 'registration-queue':
      default:
        return <QueuePage />;
    }
  }, [activePageId]);

  return (
    <AppThemeProvider>
      <PageShell
        activeId={activePageId}
        items={SHELL_NAV_SECTIONS}
        onNavigate={setActivePageId}
      >
        {page}
      </PageShell>
    </AppThemeProvider>
  );
}
