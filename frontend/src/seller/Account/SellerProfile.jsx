import { Avatar, Button, Divider } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import React from 'react'
import ProfileCard from '../../customer/components/pages/Account/ProfileFieldCard';

const SellerProfile = () => {
  return (
    <div className="lg:px-20 pt-5 pb-20 space-y-20">
      <div className="w-full lg:w-[70%]">
        <div className="flex items-center pb-3 justify-between">
          <h1 className='font-bold text-xl'> Seller Details</h1>
          <div>
            <Button className="w-16 h-16">
              <EditIcon />
            </Button>
          </div>
        </div>

        <div>
          <Avatar
            sx={{ width: "10rem", height: "10rem" }}
            src="https://png.pngtree.com/png-clipart/20250111/original/pngtree-flat-design-female-avatar-icon-with-blue-shirt-simple-and-professional-png-image_19050517.png"
          />
        </div>

        <ProfileCard keys={"Seller Name"} value={"Sita"} />
        <Divider />
        <ProfileCard keys={"email"} value={"Sita@gmail.com"} />
        <Divider />
        <ProfileCard keys={"Mobile"} value={"9876543210"} />
      </div>
    </div>
  );
}

export default SellerProfile
