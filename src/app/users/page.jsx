const getUsers = async () => {
    const response = await fetch('http://localhost:8000/api/v1/users');
    return response.json();
};

const UsersPage = async () => {
    const { users } = await getUsers();

    return (
        <div className='w-full min-h-[calc(100vh-57px)] px-5'>
            <div className='grid grid-cols-3 gap-6 mt-5'>
                {users.map((user) => (
                    <div key={user.id} className='w-full p-6 border border-[#1e1e1e] bg-[#1e1e1e]/30 rounded-lg space-y-2'>
                        <h2 className='text-3xl text-[#ffffff] font-semibold'>
                            {user.name}
                        </h2>
                        <p className='text-lg text-[#A3A3A3] font-medium'>
                            Email: {user.email}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UsersPage;
