const ProfileSection = (
    {
        userName = '',
        userStatus = '',
        profilePicture = ''
    }
) => {
  return (
    <div className="flex items-center my-8 mx-14">
      <div>
        <img
          src={profilePicture}
          width={75}
          height={75}
          className="border border-primary p-[2px] rounded-full"
        />
      </div>
      <div className="ml-8">
        <h3 className="text-2xl">{userName}</h3>
        <p className="text-lg font-light">{userStatus}</p>
      </div>
    </div>
  );
};

export default ProfileSection;
