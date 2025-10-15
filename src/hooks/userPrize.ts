import { useQuery } from "@tanstack/react-query";
import { getPrizes } from "../api/prizeApi";

export const userPrize = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getPrizes,
    staleTime: 1000 * 60, // 1 minute
  });
};
