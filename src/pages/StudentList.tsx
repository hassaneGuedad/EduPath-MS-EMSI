import { Header } from '../components/layout/Header';
import { StudentTable } from '../components/dashboard/StudentTable';
import { useStudents } from '../hooks/useStudents';

export function StudentList() {
  const {
    filteredStudents,
    searchQuery,
    setSearchQuery,
    profileFilter,
    setProfileFilter
  } = useStudents();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Liste des Étudiants" />

      <main className="p-8">
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredStudents.length} étudiant{filteredStudents.length > 1 ? 's' : ''} trouvé{filteredStudents.length > 1 ? 's' : ''}
          </p>
        </div>

        <StudentTable
          students={filteredStudents}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          profileFilter={profileFilter}
          onProfileFilterChange={setProfileFilter}
        />
      </main>
    </div>
  );
}
