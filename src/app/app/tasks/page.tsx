"use client";

import { useState } from "react";
import { DEMO_TASKS, type TaskRecord } from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { FilterDropdown } from "@/components/crm/FilterDropdown";
import { StatusBadge } from "@/components/crm/StatusBadge";

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskRecord[]>(DEMO_TASKS);
  const [priorityFilter, setPriorityFilter] = useState("All");

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  const filtered = tasks.filter(
    (t) => priorityFilter === "All" || t.priority === priorityFilter
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Follow-ups, priorities, due dates, and completion status (local state)."
        actions={
          <FilterDropdown
            label="Priority"
            value={priorityFilter}
            options={["All", "High", "Medium", "Low"]}
            onChange={setPriorityFilter}
          />
        }
      />

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-xs">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <div>
                <p
                  className={`text-sm font-semibold ${
                    task.completed ? "text-slate-400 line-through" : "text-slate-900"
                  }`}
                >
                  {task.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {task.relatedTo} • Assigned to {task.assignee} • Due {task.dueDate}
                </p>
              </div>
            </label>
            <div className="flex items-center gap-2 pl-7 sm:pl-0">
              <StatusBadge label={task.priority} />
              <StatusBadge label={task.completed ? "Completed" : "Open"} variant={task.completed ? "success" : "neutral"} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
