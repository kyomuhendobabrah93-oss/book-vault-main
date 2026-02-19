import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, Mail, Calendar } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface Student {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
}

const AdminStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      const { data: roles } = await supabase
        .from('user_roles')
        .select('user_id')
        .eq('role', 'student');

      if (roles && roles.length > 0) {
        const ids = roles.map(r => r.user_id);
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*')
          .in('id', ids)
          .order('created_at', { ascending: false });
        setStudents(profiles ?? []);
      }
      setLoading(false);
    };
    fetchStudents();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Students</h1>
        <p className="text-muted-foreground font-sans-ui mt-1">{students.length} registered students</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground font-sans-ui">
          <Users className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <p className="text-lg">No students registered yet</p>
        </div>
      ) : (
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground font-sans-ui">Student</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground font-sans-ui hidden md:table-cell">Email</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground font-sans-ui hidden lg:table-cell">Joined</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground font-sans-ui">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.map(student => (
                <tr key={student.id} className="hover:bg-secondary/30 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-navy flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{student.full_name || 'Unknown'}</p>
                        <p className="text-xs text-muted-foreground font-sans-ui md:hidden">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-sans-ui">
                      <Mail className="w-4 h-4" />
                      {student.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-sans-ui">
                      <Calendar className="w-4 h-4" />
                      {new Date(student.created_at).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium font-sans-ui bg-secondary text-secondary-foreground">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminStudents;
