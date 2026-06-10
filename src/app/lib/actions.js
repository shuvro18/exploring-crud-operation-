import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


//Delete 

export const deleteUser = async(userId) => {
    "use server"
    const res = await fetch(`http://localhost:5000/users/${userId}`,{
        method : 'DELETE'
    });
    const data = await res.json();

    if(data.deletedCount > 0){
        revalidatePath("/users")
    }

    return data ;
}



//Create New user
export const createUser = async(formData) =>{
    "use server"
    const newUser = Object.fromEntries(formData.entries());
    const res = await fetch("http://localhost:5000/users", {
        method: 'POST',
        headers:{
            'content-type': 'application/json'
        },
        body: JSON.stringify(newUser)
    })
    const data = await res.json()
    if(data.insertedId){
        revalidatePath("/users")
    }
    return data
}


//Update User

export const updateUser = async(formData, userid) =>{
    "use server"
    const updateUser = Object.fromEntries(formData.entries());
    const res = await fetch(`http://localhost:5000/users/${userid}`,{
        method: 'PATCH',
        headers:{
            'content-type': 'application/json'
        },
        body: JSON.stringify(updateUser)
    })
    const data = await res.json()

    if(data.modifiedCount > 0){
        revalidatePath("/users");
        redirect("/users");
    }

    return data
}