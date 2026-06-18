"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Filter,
  MapPin,
  Search,
  Stethoscope,
  UserRound,
} from "lucide-react";

type CalendarRole = "receptionist" | "doctor";

type AppointmentStatus =
  | "Confirmed"
  | "Scheduled"
  | "Waiting"
  | "Arrived"
  | "Completed"
  | "Cancelled";

interface CalendarAppointment {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
  status: AppointmentStatus;
  room: string;
  source: string;
}

interface AppointmentCalendarProps {
  role?: CalendarRole;
  doctorName?: string;
}

const appointments: CalendarAppointment[] = [
  {
    id: "APT-001",
    patientId: "patient-001",
    patientName: "Ananya Sharma",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-18",
    startTime: "09:00 AM",
    endTime: "09:30 AM",
    type: "Diabetes Follow-up",
    status: "Confirmed",
    room: "Room 101",
    source: "WhatsApp",
  },
  {
    id: "APT-002",
    patientId: "patient-002",
    patientName: "Rohan Iyer",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-18",
    startTime: "10:00 AM",
    endTime: "10:30 AM",
    type: "Blood Pressure Review",
    status: "Waiting",
    room: "Room 101",
    source: "Phone",
  },
  {
    id: "APT-003",
    patientId: "patient-003",
    patientName: "Meera Nair",
    doctor: "Dr. Arjun Kapoor",
    date: "2026-06-18",
    startTime: "11:00 AM",
    endTime: "11:30 AM",
    type: "Migraine Consultation",
    status: "Arrived",
    room: "Room 203",
    source: "Walk-in",
  },
  {
    id: "APT-004",
    patientId: "patient-004",
    patientName: "Kabir Khan",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-19",
    startTime: "09:30 AM",
    endTime: "10:00 AM",
    type: "Asthma Review",
    status: "Scheduled",
    room: "Room 101",
    source: "Reception",
  },
  {
    id: "APT-005",
    patientId: "patient-001",
    patientName: "Ananya Sharma",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-20",
    startTime: "12:00 PM",
    endTime: "12:30 PM",
    type: "Diet Review",
    status: "Scheduled",
    room: "Room 101",
    source: "WhatsApp",
  },
  {
    id: "APT-006",
    patientId: "patient-005",
    patientName: "Ishita Verma",
    doctor: "Dr. Neha Gupta",
    date: "2026-06-22",
    startTime: "10:30 AM",
    endTime: "11:00 AM",
    type: "General Consultation",
    status: "Confirmed",
    room: "Room 205",
    source: "Website",
  },
  {
    id: "APT-007",
    patientId: "patient-006",
    patientName: "Vikram Singh",
    doctor: "Dr. Arjun Kapoor",
    date: "2026-06-23",
    startTime: "02:00 PM",
    endTime: "02:30 PM",
    type: "Orthopaedic Review",
    status: "Scheduled",
    room: "Room 203",
    source: "Phone",
  },
  {
    id: "APT-008",
    patientId: "patient-007",
    patientName: "Nisha Jain",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-24",
    startTime: "11:30 AM",
    endTime: "12:00 PM",
    type: "Routine Check-up",
    status: "Confirmed",
    room: "Room 101",
    source: "WhatsApp",
  },
  {
    id: "APT-009",
    patientId: "patient-008",
    patientName: "Aarav Malhotra",
    doctor: "Dr. Neha Gupta",
    date: "2026-06-25",
    startTime: "03:00 PM",
    endTime: "03:30 PM",
    type: "Skin Consultation",
    status: "Scheduled",
    room: "Room 205",
    source: "Website",
  },
  {
    id: "APT-010",
    patientId: "patient-009",
    patientName: "Pooja Sethi",
    doctor: "Dr. Sarah Mehta",
    date: "2026-06-26",
    startTime: "10:00 AM",
    endTime: "10:30 AM",
    type: "Follow-up",
    status: "Completed",
    room: "Room 101",
    source: "Reception",
  },
  {
    id: "APT-011",
    patientId: "patient-010",
    patientName: "Rahul Bansal",
    doctor: "Dr. Arjun Kapoor",
    date: "2026-06-29",
    startTime: "01:00 PM",
    endTime: "01:30 PM",
    type: "Back Pain Consultation",
    status: "Confirmed",
    room: "Room 203",
    source: "Phone",
  },
  {
    id: "APT-012",
    patientId: "patient-001",
    patientName: "Ananya Sharma",
    doctor: "Dr. Sarah Mehta",
    date: "2026-07-02",
    startTime: "09:00 AM",
    endTime: "09:30 AM",
    type: "Monthly Diabetes Review",
    status: "Scheduled",
    room: "Room 101",
    source: "WhatsApp",
  },
];

const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const statusClasses: Record<AppointmentStatus, string> = {
  Confirmed: "border-green-200 bg-green-50 text-green-700",
  Scheduled: "border-blue-200 bg-blue-50 text-blue-700",
  Waiting: "border-amber-200 bg-amber-50 text-amber-700",
  Arrived: "border-cyan-200 bg-cyan-50 text-cyan-700",
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Cancelled: "border-red-200 bg-red-50 text-red-700",
};

const statusDotClasses: Record<AppointmentStatus, string> = {
  Confirmed: "bg-green-500",
  Scheduled: "bg-blue-500",
  Waiting: "bg-amber-500",
  Arrived: "bg-cyan-500",
  Completed: "bg-emerald-500",
  Cancelled: "bg-red-500",
};

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createDateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function getCalendarDays(currentMonth: Date) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const calendarStartDate = new Date(
    year,
    month,
    1 - firstDayOfMonth.getDay()
  );

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStartDate);

    date.setDate(calendarStartDate.getDate() + index);

    return date;
  });
}

function formatSelectedDate(dateKey: string) {
  return createDateFromKey(dateKey).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function AppointmentCalendar({
  role = "receptionist",
  doctorName = "Dr. Sarah Mehta",
}: AppointmentCalendarProps) {
  const today = new Date();
  const todayKey = formatDateKey(today);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [doctorFilter, setDoctorFilter] = useState("All");

  const calendarDays = useMemo(
    () => getCalendarDays(currentMonth),
    [currentMonth]
  );

  const doctorOptions = useMemo(() => {
    return Array.from(
      new Set(appointments.map((appointment) => appointment.doctor))
    );
  }, []);

  const filteredAppointments = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return appointments
      .filter((appointment) => {
        if (
          role === "doctor" &&
          doctorName &&
          appointment.doctor !== doctorName
        ) {
          return false;
        }

        if (
          role === "receptionist" &&
          doctorFilter !== "All" &&
          appointment.doctor !== doctorFilter
        ) {
          return false;
        }

        if (
          statusFilter !== "All" &&
          appointment.status !== statusFilter
        ) {
          return false;
        }

        if (!normalizedSearch) {
          return true;
        }

        return [
          appointment.patientName,
          appointment.doctor,
          appointment.type,
          appointment.status,
          appointment.room,
          appointment.source,
        ].some((value) =>
          value.toLowerCase().includes(normalizedSearch)
        );
      })
      .sort((first, second) =>
        first.startTime.localeCompare(second.startTime)
      );
  }, [
    doctorFilter,
    doctorName,
    role,
    search,
    statusFilter,
  ]);

  const appointmentsByDate = useMemo(() => {
    return filteredAppointments.reduce<
      Record<string, CalendarAppointment[]>
    >((groupedAppointments, appointment) => {
      if (!groupedAppointments[appointment.date]) {
        groupedAppointments[appointment.date] = [];
      }

      groupedAppointments[appointment.date].push(appointment);

      return groupedAppointments;
    }, {});
  }, [filteredAppointments]);

  const selectedAppointments =
    appointmentsByDate[selectedDate] ?? [];

  const selectedDateObject = createDateFromKey(selectedDate);

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const goToPreviousMonth = () => {
    const previousMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1
    );

    setCurrentMonth(previousMonth);
    setSelectedDate(formatDateKey(previousMonth));
  };

  const goToNextMonth = () => {
    const nextMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1,
      1
    );

    setCurrentMonth(nextMonth);
    setSelectedDate(formatDateKey(nextMonth));
  };

  const goToToday = () => {
    const currentDate = new Date();

    setCurrentMonth(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
      )
    );

    setSelectedDate(formatDateKey(currentDate));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-7 w-7 text-blue-700" />

            <h1 className="text-[28px] font-bold text-slate-950">
              Appointment Calendar
            </h1>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            {role === "doctor"
              ? `View appointments assigned to ${doctorName}.`
              : "View appointments, doctors, rooms and patient schedules."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToToday}
            className="btn-muted px-4 py-2 text-sm"
          >
            Today
          </button>

          <button
            type="button"
            onClick={goToPreviousMonth}
            aria-label="Previous month"
            className="btn-muted flex h-10 w-10 items-center justify-center"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goToNextMonth}
            aria-label="Next month"
            className="btn-muted flex h-10 w-10 items-center justify-center"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <section className="card p-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_180px_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, doctor, type or room"
              className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Waiting">Waiting</option>
              <option value="Arrived">Arrived</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {role === "receptionist" && (
            <div className="relative">
              <Stethoscope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <select
                value={doctorFilter}
                onChange={(event) =>
                  setDoctorFilter(event.target.value)
                }
                className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All doctors</option>

                {doctorOptions.map((doctor) => (
                  <option key={doctor} value={doctor}>
                    {doctor}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="card min-w-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">
                {monthLabel}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredAppointments.length} appointments visible
              </p>
            </div>

            <div className="hidden flex-wrap items-center gap-3 text-xs text-slate-500 md:flex">
              {[
                "Confirmed",
                "Scheduled",
                "Waiting",
                "Arrived",
              ].map((status) => (
                <div key={status} className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      statusDotClasses[
                        status as AppointmentStatus
                      ]
                    }`}
                  />

                  {status}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[850px]">
              <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {day.slice(0, 3)}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {calendarDays.map((day) => {
                  const dateKey = formatDateKey(day);
                  const dayAppointments =
                    appointmentsByDate[dateKey] ?? [];

                  const belongsToCurrentMonth =
                    day.getMonth() === currentMonth.getMonth();

                  const isSelected = dateKey === selectedDate;
                  const isToday = dateKey === todayKey;

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => setSelectedDate(dateKey)}
                      className={`min-h-[145px] border-b border-r border-slate-100 p-2 text-left transition hover:bg-blue-50/40 ${
                        belongsToCurrentMonth
                          ? "bg-white"
                          : "bg-slate-50/70"
                      } ${isSelected ? "ring-2 ring-inset ring-blue-500" : ""}`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                            isToday
                              ? "bg-blue-600 text-white"
                              : belongsToCurrentMonth
                                ? "text-slate-700"
                                : "text-slate-400"
                          }`}
                        >
                          {day.getDate()}
                        </span>

                        {dayAppointments.length > 0 && (
                          <span className="text-[10px] font-semibold text-slate-400">
                            {dayAppointments.length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        {dayAppointments
                          .slice(0, 3)
                          .map((appointment) => (
                            <div
                              key={appointment.id}
                              className={`truncate rounded-md border px-2 py-1.5 text-[11px] font-medium ${
                                statusClasses[appointment.status]
                              }`}
                            >
                              <p className="truncate font-semibold">
                                {appointment.startTime}
                              </p>

                              <p className="truncate">
                                {appointment.patientName}
                              </p>
                            </div>
                          ))}

                        {dayAppointments.length > 3 && (
                          <p className="px-1 text-[11px] font-semibold text-blue-700">
                            +{dayAppointments.length - 3} more
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <aside className="card h-fit overflow-hidden">
          <div className="border-b border-slate-100 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Selected date
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-950">
              {formatSelectedDate(selectedDate)}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {selectedAppointments.length}{" "}
              {selectedAppointments.length === 1
                ? "appointment"
                : "appointments"}
            </p>
          </div>

          <div className="max-h-[650px] space-y-3 overflow-y-auto p-4">
            {selectedAppointments.length === 0 ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-5 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <CalendarDays className="h-6 w-6" />
                </div>

                <h3 className="mt-3 font-semibold text-slate-900">
                  No appointments
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  There are no appointments scheduled for this
                  date.
                </p>
              </div>
            ) : (
              selectedAppointments.map((appointment) => (
                <article
                  key={appointment.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                        {appointment.patientName.charAt(0)}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-slate-950">
                          {appointment.patientName}
                        </h3>

                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {appointment.type}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-1 text-[10px] font-semibold ${
                        statusClasses[appointment.status]
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-slate-400" />

                      <span>
                        {appointment.startTime} -{" "}
                        {appointment.endTime}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-slate-400" />

                      <span>{appointment.doctor}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400" />

                      <span>{appointment.room}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <UserRound className="h-4 w-4 text-slate-400" />

                      <span>Booked through {appointment.source}</span>
                    </div>
                  </div>

                  <Link
                    href={`/patients/${appointment.patientId}`}
                    className="btn-muted mt-4 inline-flex w-full items-center justify-center px-3 py-2 text-sm"
                  >
                    View patient
                  </Link>
                </article>
              ))
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-xs text-slate-500">
            {selectedDateObject.toLocaleDateString("en-US", {
              weekday: "long",
            })}{" "}
            schedule
          </div>
        </aside>
      </section>
    </div>
  );
}