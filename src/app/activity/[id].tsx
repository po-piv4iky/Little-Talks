import { ACTIVITIES } from "@/entities/activity";
import { ActivityNotFoundPage } from "@/pages/ActivityNotFoundPage";
import { ActivityPage } from "@/pages/activity";
import { useLocalSearchParams } from "expo-router";

export default function ActivityRoute() {
  const { id } = useLocalSearchParams();
  const activity = ACTIVITIES.find((item) => item.id === id);

  if (!activity) {
    return <ActivityNotFoundPage />;
  }

  return <ActivityPage key={activity.id} activity={activity} />;
}
