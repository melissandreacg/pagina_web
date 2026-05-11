import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { UsersTable } from "./UsersTable";
import { NewUserForm } from "./NewUserForm";
import { SuccessMessage } from "./SuccessMessage";
import { User, UserRole, UserStatus } from "../types/user";

const initialUsers: User[] = [
  {
    id: "1",
    name: "admin1",
    email: "admin@gmail.com",
    role: "Administrador TI",
    status: "active",
    avatar: "A",
  },
  {
    id: "2",
    name: "auditor1",
    email: "auditor1@hotmail.com",
    role: "Auditor Clínico",
    status: "inactive",
    avatar: "A",
  },
  {
    id: "3",
    name: "auditor2",
    email: "auditor2@gmail.com",
    role: "Auditor Clínico",
    status: "pending",
    avatar: "A",
  },
  {
    id: "4",
    name: "Andres Rojas",
    email: "andres.rojas@gmail.com",
    role: "Administrador TI",
    status: "active",
    avatar: "A",
  },
  {
    id: "5",
    name: "Maria Lopez",
    email: "maria.lopez@hotmail.com",
    role: "Auditor Clínico",
    status: "active",
    avatar: "M",
  },
];

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<
    UserStatus | "all"
  >("all");
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleToggleUser = (
    userId: string,
    newStatus: UserStatus,
  ) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? { ...user, status: newStatus }
          : user,
      ),
    );
  };

  const handleRoleChange = (
    userId: string,
    newRole: UserRole,
  ) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, role: newRole } : user,
      ),
    );
  };

  const handleAddUser = (newUser: Omit<User, "id">) => {
    const user: User = {
      ...newUser,
      id: String(Date.now()),
      status: "active",
    };

    setUsers([...users, user]);
    setShowNewUserForm(false);

    setTimeout(() => {
      setShowSuccessMessage(true);
    }, 300);
  };

  const filteredUsers = users.filter((user) => {
    const roleMatch =
      roleFilter === "all" || user.role === roleFilter;
    const statusMatch =
      statusFilter === "all" || user.status === statusFilter;
    return roleMatch && statusMatch;
  });

  return (
    <>
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">
              Gestión de Usuarios
            </h1>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
          </div>

          <UsersTable
            users={filteredUsers}
            totalUsers={users.length}
            roleFilter={roleFilter}
            statusFilter={statusFilter}
            onRoleFilterChange={setRoleFilter}
            onStatusFilterChange={setStatusFilter}
            onToggleUser={handleToggleUser}
            onRoleChange={handleRoleChange}
            onNewUser={() => setShowNewUserForm(true)}
          />
        </div>
      </main>
      {showNewUserForm && (
        <NewUserForm
          onClose={() => setShowNewUserForm(false)}
          onAddUser={handleAddUser}
          existingEmails={users.map((u) => u.email)}
        />
      )}
      {showSuccessMessage && (
        <SuccessMessage onClose={() => setShowSuccessMessage(false)} />
      )}
    </>
  );
}