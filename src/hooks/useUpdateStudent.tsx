import axios from "@/api/axios";
import type { Student } from "@/pages/Home";
import { QueryClient, useMutation } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";

export const useUpdateStudent = ({
    queryClient,
    setOpenDialog,
    setStudent,
}: {
    queryClient: QueryClient;
    setOpenDialog: Dispatch<SetStateAction<boolean>>;
    setStudent: Dispatch<SetStateAction<Student | undefined>>;
}) => {
    return useMutation({
        mutationFn: async (updatedStudent: Student) => {
            await axios.patch(`/students/${updatedStudent.id}`, updatedStudent);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            setStudent(undefined);
            setOpenDialog(false);
        },
        onError: (error) => {
            console.error("Error updating student:", error);
        },
    });
};
