import { Button } from '@mantine/core';
import routes from 'Lib/Routes/Routes';
import { useNavigate } from 'react-router-dom';
import { TbArrowBackUp } from 'react-icons/tb';

export default function UnauthorisedPage() {
  const navigate = useNavigate();
  return (
    <div className=' w-full flex flex-col justify-center items-center h-96 gap-1'>
      <h2 className=' m-0 p-0'>You are not authorised.</h2>
      <Button
        onClick={() => {
          navigate(routes.dashboard.dashboard.path);
        }}>
        <TbArrowBackUp
          size={18}
          className=' mx-1'
        />
        Home
      </Button>
    </div>
  );
}
