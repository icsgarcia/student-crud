import axios from "@/api/axios";
import type { Student } from "@/pages/Home";
import { QueryClient, useMutation } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";

export const useAddStudent = ({
    queryClient,
    setOpenDialog,
    setStudent,
}: {
    queryClient: QueryClient;
    setOpenDialog: Dispatch<SetStateAction<boolean>>;
    setStudent: Dispatch<SetStateAction<Student | undefined>>;
}) => {
    return useMutation({
        mutationFn: async (newStudent: Student) => {
            await axios.post("/students", newStudent);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            setStudent(undefined);
            setOpenDialog(false);
        },
        onError: (error) => {
            console.error("Error adding student:", error);
        },
    });
};
