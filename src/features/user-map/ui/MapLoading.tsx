import type { User } from "../types/user";

interface MapLoadingProps {
    loading: boolean;
    visibleUsers: User[];
    users: User[];
}

export default function MapLoading({loading, visibleUsers, users} : MapLoadingProps) {
    return (
        <div style={{ fontSize: 15, opacity: 0.8 }}>
          {loading ? "Завантаження..." : `Показано: ${visibleUsers.length} / ${users.length}`}
        </div>
    )
}