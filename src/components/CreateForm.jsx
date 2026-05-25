'use client';

const CreateForm = () => {
    const handleFormSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);

        fetch('http://localhost:8000/api/v1/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data),
        })
            .then((res) => res.json())
            .then((data) => console.log(data));
    };

    return (
        <form
            onSubmit={handleFormSubmit}
            className='flex items-center justify-center gap-6 flex-col'
        >
            <input
                type='text'
                placeholder='username'
                name='name'
                className='w-[400px] border border-[#1e1e1e] rounded-lg p-4 text-[#ffffff] bg-[#1e1e1e]/30 outline-none placeholder:text-[#A3A3A3]'
            />
            <input
                type='text'
                placeholder='email'
                name='email'
                className='w-[400px] border border-[#1e1e1e] rounded-lg p-4 text-[#ffffff] bg-[#1e1e1e]/30 outline-none placeholder:text-[#A3A3A3]'
            />
            <input
                type='submit'
                className='w-[400px] border border-[#ffffff] rounded-lg p-4 bg-[#ffffff] outline-none text-[#1e1e1e] font-semibold cursor-pointer'
            />
        </form>
    );
};

export default CreateForm;
