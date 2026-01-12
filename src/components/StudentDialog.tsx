import {
    type ChangeEvent,
    type Dispatch,
    type FormEvent,
    type SetStateAction,
} from "react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { type Student } from "@/pages/Home";
import { Button } from "./ui/button";

const StudentFormDialog = ({
    openDialog,
    setOpenDialog,
    student: existingStudent,
    isEditing,
    handleChange,
    handleSubmit,
}: {
    openDialog: boolean;
    setOpenDialog: Dispatch<SetStateAction<boolean>>;
    student?: Student;
    isEditing: boolean;
    handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
}) => {
    return (
        <>
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="sm:max-w-125">
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold text-slate-900">
                                {isEditing ? "Edit Student" : "Add New Student"}
                            </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor="firstName"
                                    className="text-sm font-medium text-slate-700 block"
                                >
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    onChange={handleChange}
                                    value={
                                        existingStudent
                                            ? existingStudent.firstName
                                            : ""
                                    }
                                    className="border border-slate-300 rounded-lg block w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Enter first name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="lastName"
                                    className="text-sm font-medium text-slate-700 block"
                                >
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    onChange={handleChange}
                                    value={
                                        existingStudent
                                            ? existingStudent.lastName
                                            : ""
                                    }
                                    className="border border-slate-300 rounded-lg block w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Enter last name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="email"
                                    className="text-sm font-medium text-slate-700 block"
                                >
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    onChange={handleChange}
                                    value={
                                        existingStudent
                                            ? existingStudent.email
                                            : ""
                                    }
                                    className="border border-slate-300 rounded-lg block w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="student@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="course"
                                    className="text-sm font-medium text-slate-700 block"
                                >
                                    Course
                                </label>
                                <input
                                    type="text"
                                    name="course"
                                    onChange={handleChange}
                                    value={
                                        existingStudent
                                            ? existingStudent.course
                                            : ""
                                    }
                                    className="border border-slate-300 rounded-lg block w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="e.g., BSIT, BSBA"
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="yearLevel"
                                    className="text-sm font-medium text-slate-700 block"
                                >
                                    Year Level
                                </label>
                                <input
                                    type="text"
                                    name="yearLevel"
                                    onChange={handleChange}
                                    value={
                                        existingStudent
                                            ? existingStudent.yearLevel
                                            : ""
                                    }
                                    className="border border-slate-300 rounded-lg block w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="e.g., 1, 2, 3, 4"
                                />
                            </div>
                        </div>

                        <DialogFooter className="gap-2">
                            <DialogClose asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="rounded-lg"
                                >
                                    Cancel
                                </Button>
                            </DialogClose>
                            <Button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 rounded-lg"
                            >
                                {isEditing ? "Edit Student" : "Add Student"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default StudentFormDialog;
