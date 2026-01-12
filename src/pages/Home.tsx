import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FilePen, Trash2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type ChangeEvent, type FormEvent } from "react";
import StudentFormDialog from "../components/StudentDialog";
import DeleteStudentDialog from "../components/DeleteStudentDialog";
import { useStudents } from "@/hooks/useStudents";
import { useDeleteStudent } from "@/hooks/useDeleteStudent";
import { useAddStudent } from "@/hooks/useAddStudent";
import { useUpdateStudent } from "@/hooks/useUpdateStudent";
import { useStudentByKeyword } from "@/hooks/useStudentsByKeyword";

export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    course: string;
    yearLevel: string;
}

function Home() {
    const queryClient = useQueryClient();

    const [student, setStudent] = useState<Student>();
    const [search, setSearch] = useState<string>("");
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState(false);

    const { data: allStudents = [] } = useStudents();
    const { data: results = [] } = useStudentByKeyword(search);
    const students = search ? results : allStudents;

    const addStudentMutation = useAddStudent({
        queryClient,
        setOpenDialog,
        setStudent,
    });
    const updateStudentMutation = useUpdateStudent({
        queryClient,
        setOpenDialog,
        setStudent,
    });
    const deleteStudentMutation = useDeleteStudent({
        queryClient,
        setOpenDeleteDialog,
        setStudent,
    });

    const handleAddButton = () => {
        setStudent(undefined);
        setIsEditing(false);
        setOpenDialog(true);
    };

    const handleEditButton = (student: Student) => {
        setStudent(student);
        setIsEditing(true);
        setOpenDialog(true);
    };

    const handleDeleteButton = (student: Student) => {
        setStudent(student);
        setOpenDeleteDialog(true);
    };

    const deleteStudent = () => {
        if (student?.id) {
            deleteStudentMutation.mutate(student.id);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setStudent(
            (prevData) =>
                ({
                    ...prevData,
                    [name]: value,
                } as Student)
        );
    };
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isEditing) {
            updateStudentMutation.mutate(student as Student);
        } else {
            addStudentMutation.mutate(student as Student);
        }
    };

    return (
        <>
            <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <div className="bg-linear-to-r from-blue-600 to-blue-700 px-8 py-6">
                            <h1 className="text-3xl font-bold text-white mb-2">
                                Student Management System
                            </h1>
                            <p className="text-blue-100 text-sm">
                                Manage and organize your student records
                            </p>
                        </div>

                        <div className="px-8 py-6 bg-slate-50 border-b border-slate-200">
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                                <div className="flex-1 max-w-md">
                                    <input
                                        type="text"
                                        name="search"
                                        value={search || ""}
                                        onChange={(
                                            e: ChangeEvent<HTMLInputElement>
                                        ) => setSearch(e.target.value)}
                                        placeholder="Search students..."
                                        className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                                    />
                                </div>
                                <Button
                                    onClick={handleAddButton}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
                                >
                                    + Add Student
                                </Button>
                            </div>
                        </div>

                        <div className="px-8 py-6">
                            <div className="overflow-x-auto rounded-lg border border-slate-200">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-slate-50 hover:bg-slate-50">
                                            <TableHead className="font-semibold text-slate-700">
                                                ID
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700">
                                                First Name
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700">
                                                Last Name
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700">
                                                Email
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700">
                                                Course
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700">
                                                Year Level
                                            </TableHead>
                                            <TableHead className="font-semibold text-slate-700 text-center">
                                                Actions
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {students &&
                                            students.map(
                                                (
                                                    student: Student,
                                                    index: number
                                                ) => (
                                                    <TableRow
                                                        key={student.id}
                                                        className="hover:bg-slate-50 transition-colors"
                                                    >
                                                        <TableCell className="font-medium text-slate-900">
                                                            {index + 1}
                                                        </TableCell>
                                                        <TableCell className="text-slate-700">
                                                            {student.firstName}
                                                        </TableCell>
                                                        <TableCell className="text-slate-700">
                                                            {student.lastName}
                                                        </TableCell>
                                                        <TableCell className="text-slate-600">
                                                            {student.email}
                                                        </TableCell>
                                                        <TableCell>
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                                {student.course}
                                                            </span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                                Year{" "}
                                                                {
                                                                    student.yearLevel
                                                                }
                                                            </span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex gap-2 justify-center">
                                                                <button
                                                                    onClick={() =>
                                                                        handleEditButton(
                                                                            student
                                                                        )
                                                                    }
                                                                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                                                                >
                                                                    <FilePen className="w-4 h-4 text-blue-600 group-hover:text-blue-700" />
                                                                </button>
                                                                <button
                                                                    onClick={() =>
                                                                        handleDeleteButton(
                                                                            student
                                                                        )
                                                                    }
                                                                    className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                                                                >
                                                                    <Trash2 className="w-4 h-4 text-red-600 group-hover:text-red-700" />
                                                                </button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            )}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </div>
                </div>

                <StudentFormDialog
                    openDialog={openDialog}
                    setOpenDialog={setOpenDialog}
                    student={student}
                    isEditing={isEditing}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                />

                <DeleteStudentDialog
                    openDeleteDialog={openDeleteDialog}
                    setOpenDeleteDialog={setOpenDeleteDialog}
                    student={student}
                    handleDeleteStudent={deleteStudent}
                />
            </div>
        </>
    );
}

export default Home;
