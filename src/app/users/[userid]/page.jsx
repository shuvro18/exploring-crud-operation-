import { getUserId } from "@/app/lib/data";


const userDetailsPage = async({params}) => {
    const {userid} = await params;
    const user = await getUserId(userid);

    return (
        <div>
            hello{user.name}
        </div>
    );
};

export default userDetailsPage;