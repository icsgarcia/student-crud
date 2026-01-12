import axios from "@/api/axios";
import type { Student } from "@/pages/Home";
import { QueryClient, useMutation } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";

export const useDeleteStudent = ({
    queryClient,
    setOpenDeleteDialog,
    setStudent,
}: {
    queryClient: QueryClient;
    setOpenDeleteDialog: Dispatch<SetStateAction<boolean>>;
    setStudent: Dispatch<SetStateAction<Student | undefined>>;
}) => {
    return useMutation({
        mutationFn: async (id: number) => {
            await axios.delete(`/students/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            setOpenDeleteDialog(false);
            setStudent(undefined);
        },
        onError: (error) => {
            console.error("Error deleting student:", error);
        },
    });
};
