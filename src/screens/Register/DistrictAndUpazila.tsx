import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type GeoDataResult = {
	districts?: Array<{ id: string | number; name: string }>;
	upazilas?: Array<{ id: string | number; name: string }>;
};

const DistrictAndUpazila = () => {
	const { data = {}, isLoading } = useQuery<GeoDataResult>({
		queryKey: ["district-upzila"],
		queryFn: async () => {
			const districtsResponse  = await axios.get("/districts.json");
			const upazilasResponse  = await axios.get("/upazilas.json");
			const districts = districtsResponse.data[2]?.data;
			const upazilas = upazilasResponse.data[2]?.data;
			return { districts, upazilas};
		},
	});

	const { districts, upazilas } = data;
	// console.log(districts, upazilas)
	return { districts, upazilas, isLoading };
};

export default DistrictAndUpazila;
