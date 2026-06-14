import {
  Bell,
  Calendar,
  UserCircle2,
} from "lucide-react";

const Navbar = () => {
  return (
    <div className="h-20 bg-white border-b px-8 flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold">
          Video Analysis Dashboard
        </h1>

        <p className="text-gray-500 text-sm">
          Upload pre-recorded traffic videos and detect violations automatically
        </p>

      </div>

      <div className="flex items-center gap-5">

        {/* Date */}

        <div className="bg-gray-50 px-4 py-2 rounded-xl border flex items-center gap-3">

          <Calendar size={20} />

          <div>
            <p className="text-sm font-semibold">
              24 May 2025
            </p>

            <p className="text-xs text-gray-500">
              Saturday
            </p>
          </div>

        </div>

        {/* Bell */}

        <button className="relative">

          <Bell size={22} />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>

        </button>

        {/* User */}

        <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border">

          <UserCircle2 size={36} />

          <div>
            <h4 className="font-semibold">
              Admin
            </h4>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;