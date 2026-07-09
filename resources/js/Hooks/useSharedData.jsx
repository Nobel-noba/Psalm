import { usePage } from "@inertiajs/react";

export default function useSharedData() {
    return usePage().props;
}