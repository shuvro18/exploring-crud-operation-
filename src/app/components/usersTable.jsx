'use client'

import { Button, Table, AlertDialog  } from "@heroui/react";
import Link from "next/link";


const UsersTable = ({ users, deleteUser }) => {
    const handleDelete = async(userId) => {
        await deleteUser(userId)
    }
    return (
        <div className="w-6xl mx-auto">
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Team members" className="min-w-150">
                        <Table.Header>
                            <Table.Column isRowHeader>Name</Table.Column>
                            <Table.Column>Email</Table.Column>
                            <Table.Column>Role</Table.Column>
                            <Table.Column>Actions</Table.Column>
                        </Table.Header>
                        <Table.Body>
                            {users.map(user =>
                                <Table.Row key={user._id}>
                                    <Table.Cell>{user.name}</Table.Cell>
                                    <Table.Cell>{user.email}</Table.Cell>
                                    <Table.Cell>{user.role}</Table.Cell>
                                    <Table.Cell>
                                        <Link href={`/users/${user._id}`}>
                                            <Button variant="outline">Details</Button>
                                        </Link>
                                        <Link href={`/users/${user._id}/edit`}>
                                            <Button variant="outline">Edit</Button>
                                        </Link>

                                        <AlertDialog>
                                            <Button variant="danger">Delete Project</Button>
                                            <AlertDialog.Backdrop>
                                                <AlertDialog.Container>
                                                    <AlertDialog.Dialog className="sm:max-w-100">
                                                        <AlertDialog.CloseTrigger />
                                                        <AlertDialog.Header>
                                                            <AlertDialog.Icon status="danger" />
                                                            <AlertDialog.Heading>Delete {user.name} permanently?</AlertDialog.Heading>
                                                        </AlertDialog.Header>
                                                        <AlertDialog.Body>
                                                            <p>
                                                                This will permanently delete <strong>My Awesome Project</strong> and all of its
                                                                data. This action cannot be undone.
                                                            </p>
                                                        </AlertDialog.Body>
                                                        <AlertDialog.Footer>
                                                            <Button className="btn">
                                                                Cancel
                                                            </Button>
                                                            <Button onClick={()=>{handleDelete(user._id)}} slot="close" variant="danger">
                                                                Delete {user.name}
                                                            </Button>
                                                        </AlertDialog.Footer>
                                                    </AlertDialog.Dialog>
                                                </AlertDialog.Container>
                                            </AlertDialog.Backdrop>
                                        </AlertDialog>

                                    </Table.Cell>
                                </Table.Row>
                            )}

                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );
};

export default UsersTable;