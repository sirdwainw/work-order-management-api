import store from "../data/store.js";

export const getAllWorkOrders = (req, res) => {
  res.json({
    count: store.workOrders.length,
    workOrders: store.workOrders,
  });
};

export const adminUpdateWorkOrder = (req, res) => {
  const { id } = req.params;
  const wo = store.workOrders.find((w) => w.id === id);

  if (!wo) return res.status(404).json({ message: "Work order not found" });

  const {
    title,
    description,
    status,
    priority,
    dueDate,
    assignedTo,
    route,
    address,
    accountNumber,
    meter,
    geo,
    locationNotes,
  } = req.body;

  // Admin can update any fields 
  if (title !== undefined) wo.title = title;
  if (description !== undefined) wo.description = description;
  if (status !== undefined) wo.status = status;
  if (priority !== undefined) wo.priority = priority;
  if (dueDate !== undefined) wo.dueDate = dueDate;

  // Presto-shaped admin fields 
  if (assignedTo !== undefined) wo.assignedTo = assignedTo;
  if (route !== undefined) wo.route = route;
  if (address !== undefined) wo.address = address;
  if (accountNumber !== undefined) wo.accountNumber = accountNumber;
  if (meter !== undefined) wo.meter = meter;
  if (geo !== undefined) wo.geo = geo;
  if (locationNotes !== undefined) wo.locationNotes = locationNotes;

  wo.updatedAt = new Date().toISOString();

  res.json({ workOrder: wo });
};

export const adminDeleteWorkOrder = (req, res) => {
  const { id } = req.params;
  const index = store.workOrders.findIndex((w) => w.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Work order not found" });

  store.workOrders.splice(index, 1);

  res.json({ message: "Work order deleted by admin" });
};
