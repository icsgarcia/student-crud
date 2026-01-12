import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";
import type { Dispatch, FormEvent, SetStateAction } from "react";
import type { Student } from "@/pages/Home";

const DeleteStudentDialog = ({
    openDeleteDialog,
    setOpenDeleteDialog,
    student,
    handleDeleteStudent,
}: {
    openDeleteDialog: boolean;
    setOpenDeleteDialog: Dispatch<SetStateAction<boolean>>;
    student?: Student;
    handleDeleteStudent?: () => void;
}) => {
    const handleDelete = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (handleDeleteStudent) {
            handleDeleteStudent();
        }
        setOpenDeleteDialog(false);
    };

    return (
        <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
            <DialogContent className="sm:max-w-125">
                <form onSubmit={handleDelete}>
                    <DialogHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-3 bg-red-100 rounded-full">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                            <DialogTitle className="text-2xl font-bold text-slate-900">
                                Delete Student
                            </DialogTitle>
                        </div>
                        <DialogDescription className="text-base text-slate-600 pt-2">
                            This action cannot be undone. This will permanently
                            delete the student record from the database.
                        </DialogDescription>
                    </DialogHeader>

                    {student && (
                        <div className="my-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                            <p className="text-sm font-medium text-slate-700 mb-3">
                                You are about to delete:
                            </p>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">
                                        Name:
                                    </span>
                                    <span className="text-sm font-semibold text-slate-900">
                                        {student.firstName} {student.lastName}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">
                                        Email:
                                    </span>
                                    <span className="text-sm font-medium text-slate-900">
                                        {student.email}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">
                                        Course:
                                    </span>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {student.course}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">
                                        Year Level:
                                    </span>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        Year {student.yearLevel}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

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
                            className="bg-red-600 hover:bg-red-700 text-white rounded-lg"
                        >
                            Delete Student
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default DeleteStudentDialog;
