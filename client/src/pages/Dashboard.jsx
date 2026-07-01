import useAuthStore from "../store/authStore";

export default function Dashboard() {
  const user = useAuthStore(
    (state) => state.user
  );

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Welcome {user?.name}
      </h1>
    </div>
  );
}