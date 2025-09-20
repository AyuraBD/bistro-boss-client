import SectionTitle from '../../../Components/Sections/SectionTitle'
import { useForm } from "react-hook-form";
import useAxiosPublic from '../../../Hooks/useAxiosPublic';
import UseAxiosSecure from '../../../Hooks/UseAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import Loading from '../../../Components/Sections/Loading/Loading';

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

const UpdateMenu = () => {
    const { register, handleSubmit, reset } = useForm();
    const axiosPublic = useAxiosPublic();
    const axiosSecure = UseAxiosSecure();
    const {id} = useParams();

    const {data: menuDetails, refetch, isPending: isLoading} = useQuery({
      queryKey: ['menuDetails', id],
      queryFn: async () =>{
        const res = await axiosSecure.get(`/menuDetails/${id}`);
        return res.data;
      },
      enabled: !!id,
    })
    if(isLoading){
      return <Loading></Loading>
    }
    
    const onSubmit = async (data) => {
        
        // image upload to imgbb and get an url
        const imageFile = {image: data.image[0]};
        const res = await axiosPublic.post(image_hosting_api, imageFile, {
          headers:{
            'content-type' : 'multipart/form-data'
          }
        });
        if(res.data.success){
          // Now send the menu data to the db with utl
          const menuItem = {
            name: data.name,
            category: data.category,
            price: parseFloat(data.price),
            recipe: data.recipe,
            image: res.data.data.display_url
          }
          console.log(menuItem);
          const menuRes = await axiosSecure.patch(`/menuDetails/update/${menuDetails._id}`, menuItem);
          console.log(menuRes);
          if(menuRes.data.modifiedCount > 0){
            // Show success popup
            reset();
            refetch();
            Swal.fire({
              position: "center",
              icon:"success",
              title:`${data.name} hase been updated`,
              showConfirmButton: false,
              timer: 1500
            })
    
          }
        }
    
      }
  return (
    <div className='py-6 px-6 lg:px-10'>
      <SectionTitle heading="Update menu"></SectionTitle>
       <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-4'>
            <label className='label w-full'>
              <span className='label-text'>Recipe name</span>
            </label>
            <input {...register('name')} type="text" defaultValue={menuDetails?.name} placeholder='Type recipe name' required className='input input-bordered w-full' />
          </div>
          <div className='flex flex-col md:flex-row lg:flex-row gap-4 mb-4'>
            {/* Category */}
            <div className='w-full md:w-1/2 lg:w-1/2'>
              <label className='label w-full'>
                <span className='label-text'>Category</span>
              </label>
              <select {...register('category')} defaultValue={menuDetails.category} required className="select select-bordered w-full">
                <option disabled >Select a category</option>
                <option value="salad">Salad</option>
                <option value="pizza">Pizza</option>
                <option value="soup">Soup</option>
                <option value="dessert">Dessert</option>
                <option value="drinks">Drinks</option>
              </select>
            </div>
            {/* Price */}
            <div className='w-full md:w-1/2 lg:w-1/2'>
              <label className='label w-full'>
                <span className='label-text'>Price</span>
              </label>
              <input {...register('price')} type="number" defaultValue={menuDetails.price} placeholder='Type price' required className='input input-bordered w-full' />
            </div>
          </div>
          <div className='mb-4'>
            <label className='label w-full'>
              <span className='label-text'>Recipe details</span>
            </label>
            <textarea {...register('recipe')} type="text" defaultValue={menuDetails.recipe} placeholder='Type recipe details' required className='textarea textarea-bordered w-full' />
          </div>
          <div className="mb-4">
            <input {...register('image')} type="file" required className='w-full file-input' />
          </div>
          <div>
            <input type="submit" value="Update menu item" className='bg-primary-color text-white px-6 py-3 rounded-md cursor-pointer' />
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateMenu