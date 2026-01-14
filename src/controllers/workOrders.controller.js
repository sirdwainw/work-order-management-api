import store from "../data/store.js";
import { nextId } from "../utils/id.js";
import { WORK_ORDER_STATUS, WORK_ORDER_PRIORITY } from "../utils/constants.js";

const isValidStatus = (status) => WORK_ORDER_STATUS.includes(status);
const isValidPriority = (priority) => WORK_ORDER_PRIORITY.includes(priority);

export const getWorkOrders = (req, res) => {
  const mine = store.workOrders.filter((wo) => wo.ownerId === req.user.id);
  res.json({ count: mine.length, workOrders: mine });
};

export const getWorkOrderById = (req, res) => {
  const { id } = req.params;
  const wo = store.workOrders.find((w) => w.id === id);

  if (!wo) return res.status(404).json({ message: "Work order not found" });

  const isOwner = wo.ownerId === req.user.id;
  const isAdmin = req.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return res
      .status(403)
      .json({ message: "Not allowed to view this work order" });
  }

  res.json({ workOrder: wo });
};

export const createWorkOrder = (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (!title || !description || !status) {
    return res
      .status(400)
      .json({ message: "title, description, and status are required" });
  }
  if (!isValidStatus(status)) {
    return res
      .status(400)
      .json({
        message: `status must be one of: ${WORK_ORDER_STATUS.join(", ")}`,
      });
  }

  // priority is optional but if provided must be valid
  if (priority && !isValidPriority(priority)) {
    return res
      .status(400)
      .json({
        message: `priority must be one of: ${WORK_ORDER_PRIORITY.join(", ")}`,
      });
  }

  const now = new Date().toISOString();

  const workOrder = {
    id: nextId(store, "workOrderId"),
    title,
    description,
    status,
    priority: priority || "medium",
    dueDate: dueDate || null,

    // Ownership for rubric
    ownerId: req.user.id,

    // Presto-shaped placeholders (safe to keep null/empty for now)
    assignedTo: null,
    route: null,
    meter: null, // later: { electronicId, serialNumber, size }
    accountNumber: null,
    address: null,
    geo: { latitude: null, longitude: null },
    locationNotes: "",
    photos: [],

    createdAt: now,
    updatedAt: now,
  };

  store.workOrders.push(workOrder);

  res.status(201).json({ workOrder });
};

export const updateWorkOrder = (req, res) => {
  const { id } = req.params;
  const wo = store.workOrders.find((w) => w.id === id);

  if (!wo) return res.status(404).json({ message: "Work order not found" });

  const isOwner = wo.ownerId === req.user.id;
  const isAdmin = req.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return res
      .status(403)
      .json({ message: "Not allowed to update this work order" });
  }

  const { title, description, status, priority, dueDate } = req.body;

  if (status && !isValidStatus(status)) {
    return res
      .status(400)
      .json({
        message: `status must be one of: ${WORK_ORDER_STATUS.join(", ")}`,
      });
  }
  if (priority && !isValidPriority(priority)) {
    return res
      .status(400)
      .json({
        message: `priority must be one of: ${WORK_ORDER_PRIORITY.join(", ")}`,
      });
  }

  if (title !== undefined) wo.title = title;
  if (description !== undefined) wo.description = description;
  if (status !== undefined) wo.status = status;
  if (priority !== undefined) wo.priority = priority;
  if (dueDate !== undefined) wo.dueDate = dueDate;

  wo.updatedAt = new Date().toISOString();

  res.json({ workOrder: wo });
};

export const deleteWorkOrder = (req, res) => {
  const { id } = req.params;
  const index = store.workOrders.findIndex((w) => w.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Work order not found" });

  const wo = store.workOrders[index];

  const isOwner = wo.ownerId === req.user.id;
  const isAdmin = req.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return res
      .status(403)
      .json({ message: "Not allowed to delete this work order" });
  }

  store.workOrders.splice(index, 1);

  res.json({ message: "Work order deleted" });
};
