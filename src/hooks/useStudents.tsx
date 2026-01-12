import axios from "@/api/axios";
import { useQuery } from "@tanstack/react-query";

export const useStudents = () => {
    return useQuery({
        queryKey: ["students"],
        queryFn: async () => {
            try {
                const response = await axios.get("/students");
                return response.data;
            } catch (error) {
                console.error("Error fetching students:", error);
            }
        },
    });
};
