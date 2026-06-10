import UsersTable from "../components/usersTable";
import { deleteUser } from "../lib/actions";
import { getUsers } from "../lib/data";


const UserPage = async() => {
    
    const user = await getUsers();
    

    return (
        <div>
            <p> This is user page:{user.length} </p>
            <UsersTable users={user} deleteUser={deleteUser}></UsersTable>
        </div>
    );
};

export default UserPage;