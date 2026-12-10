import { api, ApiError } from "@/app/api/api";
import { BookingRequest } from "@/types/booking";
import { NextRequest, NextResponse } from "next/server";

interface Props {
  params: Promise<{ carId: string }>;
}

export async function POST(request: NextRequest, { params }: Props) {
  try {
    const { carId } = await params;
    const body: BookingRequest = await request.json();
    const { data } = await api.post(`/cars/${carId}/booking-requests`, body);
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data?.error ??
          (error as ApiError).message,
      },
      { status: (error as ApiError).status },
    );
  }
}
