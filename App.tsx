import { useEffect, useMemo, useState, startTransition } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { AppIntroScreen } from './src/components/AppIntroScreen';
import { BottomTabs } from './src/components/BottomTabs';
import { DashboardScreen } from './src/components/DashboardScreen';
import { DiagnosisScreen } from './src/components/DiagnosisScreen';
import { HomeScreen } from './src/components/HomeScreen';
import { MyScreen } from './src/components/MyScreen';
import { StudentsScreen } from './src/components/StudentsScreen';
import { palette } from './src/constants/theme';
import { createDiagnosisRecord, runMockDiagnosis } from './src/services/diagnosis';
import { appendDiagnosisRecord, initializeAppData, resetDemoData } from './src/services/storage';
import type { AppData, AppTab, DiagnosisRecord, DiagnosisResult } from './src/types';

export default function App() {
  const [tab, setTab] = useState<AppTab>('home');
  const [appData, setAppData] = useState<AppData | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [activeResult, setActiveResult] = useState<DiagnosisResult | null>(null);
  const [analysisSteps, setAnalysisSteps] = useState<string[]>([]);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [hasEnteredApp, setHasEnteredApp] = useState(false);

  useEffect(() => {
    initializeAppData().then(setAppData);
  }, []);

  const selectedStudent = useMemo(
    () => appData?.students.find((student) => student.id === selectedStudentId) ?? null,
    [appData, selectedStudentId]
  );

  const handleEnterApp = () => {
    setHasEnteredApp((current) => current || !!appData);
  };

  const handleBackToIntro = () => {
    setHasEnteredApp(false);
    setTab('home');
  };

  const handleDiagnose = async (payload: {
    studentId: number | null;
    studentName: string;
    teacherQuestion: string;
    studentDialogue: string;
  }) => {
    if (!appData || isDiagnosing) return;
    setIsDiagnosing(true);
    setActiveResult(null);
    setAnalysisSteps([]);
    const result = await runMockDiagnosis(payload, (step) => {
      setAnalysisSteps((current) => [...current, step]);
    });
    const record = createDiagnosisRecord({
      result,
      studentId: payload.studentId,
      studentName: payload.studentName || '匿名学生',
    });
    const nextData = await appendDiagnosisRecord(record);
    setAppData(nextData);
    setActiveResult(result);
    setIsDiagnosing(false);
    if (payload.studentId) setSelectedStudentId(payload.studentId);
  };

  const handleOpenStudent = (studentId: number) => {
    setSelectedStudentId(studentId);
    startTransition(() => setTab('students'));
  };

  const handleOpenRecord = (record: DiagnosisRecord) => {
    setActiveResult(record.result);
    setSelectedStudentId(record.studentId ?? null);
    startTransition(() => setTab('diagnosis'));
  };

  const handleResetDemoData = async () => {
    const nextData = await resetDemoData();
    setAppData(nextData);
    setSelectedStudentId(null);
    setActiveResult(null);
    setAnalysisSteps([]);
    setTab('home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle='dark-content' />
      <View style={styles.shell}>
        {!hasEnteredApp ? (
          <AppIntroScreen isLoading={!appData} canAutoEnter={!!appData} onEnter={handleEnterApp} />
        ) : null}

        {hasEnteredApp && appData && tab === 'home' ? (
          <HomeScreen students={appData.students} records={appData.records} onChangeTab={setTab} onOpenStudent={handleOpenStudent} onOpenIntro={handleBackToIntro} />
        ) : null}
        {hasEnteredApp && appData && tab === 'diagnosis' ? (
          <DiagnosisScreen
            students={appData.students}
            records={appData.records}
            selectedStudent={selectedStudent}
            activeResult={activeResult}
            analysisSteps={analysisSteps}
            isDiagnosing={isDiagnosing}
            onDiagnose={handleDiagnose}
            onOpenStudent={handleOpenStudent}
            onOpenRecord={handleOpenRecord}
          />
        ) : null}
        {hasEnteredApp && appData && tab === 'students' ? (
          <StudentsScreen students={appData.students} records={appData.records} selectedStudentId={selectedStudentId} onSelectStudent={setSelectedStudentId} onOpenRecord={handleOpenRecord} />
        ) : null}
        {hasEnteredApp && appData && tab === 'dashboard' ? (
          <DashboardScreen students={appData.students} records={appData.records} onOpenStudent={handleOpenStudent} />
        ) : null}
        {hasEnteredApp && appData && tab === 'my' ? (
          <MyScreen students={appData.students} records={appData.records} onResetDemoData={handleResetDemoData} />
        ) : null}
        {hasEnteredApp && appData ? <BottomTabs activeTab={tab} onChange={setTab} /> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  shell: {
    flex: 1,
    backgroundColor: palette.background,
  },
});
