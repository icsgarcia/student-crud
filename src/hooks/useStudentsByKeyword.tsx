import axios from "@/api/axios";
import { useQuery } from "@tanstack/react-query";

export const useStudentByKeyword = (keyword: string) => {
    return useQuery({
        queryKey: ["students", keyword],
        queryFn: async () => {
            const response = await axios.get(
                `/students/search?keyword=${keyword}`
            );
            return response.data;
        },
        enabled: !!keyword,
    });
};
