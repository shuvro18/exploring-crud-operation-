import { updateUser } from "@/app/lib/actions";
import { getUserId } from "@/app/lib/data";
import { Button, Input, Label, Modal,  TextField } from "@heroui/react";


const EditPage = async({ params }) => {
    const { userid } = await params;
    const user = await getUserId(userid);
    // console.log(user);
    
    const updateUserDetails = async(formData) =>{
        "use server"
        
        return updateUser(formData, userid)
    }
    

    return (
        <div>
            this is edit page
            <div className="w-1/2 mx-auto">
                <form action={updateUserDetails} className="flex flex-col gap-4">
                    <TextField className="w-full" name="name" type="text" variant="secondary" defaultValue={user?.name}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" type="email" variant="secondary" defaultValue={user?.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" type="role" variant="secondary" defaultValue={user?.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter your role" />
                    </TextField>
                    <Modal.Footer>
                        <Button slot="close" variant="secondary">
                            Cancel
                        </Button>
                        <Button type="submit" slot="close">Create User</Button>
                    </Modal.Footer>
                </form>
            </div>
        </div>
    );
};

export default EditPage;