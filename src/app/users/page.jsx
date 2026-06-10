import FormModal from "../components/FormModal";
import UsersTable from "../components/usersTable";
import { createUser, deleteUser } from "../lib/actions";
import { getUsers } from "../lib/data";


const UserPage = async() => {
    
    const user = await getUsers();
    

    return (
        <div className="w-6xl mx-auto">
            <div className="flex justify-between">
                <p> This is user page:{user.length} </p>
                <FormModal createUserAction={createUser}></FormModal>
            </div>
            <UsersTable users={user} deleteUser={deleteUser}></UsersTable>
        </div>
    );
};

export default UserPage;