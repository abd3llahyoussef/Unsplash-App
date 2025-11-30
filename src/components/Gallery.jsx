import{useQuery} from '@tanstack/react-query';
import {fetchImages} from '../CustomFetch';
import { useAppContext } from '../Context';

export default function Gallery() {

  const{searchText} = useAppContext();
  const {isLoading,data,isError,error} = useQuery({
    queryKey: ['images', searchText],
    queryFn:()=> fetchImages(searchText? searchText : 'cat')
  });

  if(isLoading){
    return <h2>Loading...</h2>
  }
  return (
    <div className='image-container'>
      {data.results.map((item)=>{
        return <img src={item.urls.small} alt={item.alt_description} key={item.id} />
      })}
    </div>
  )
}
