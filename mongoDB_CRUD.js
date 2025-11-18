//Run In Mongosh or paste command below//

//insert Records at customers
db.customers.insertMany([
  { _id: "C000001", name: "Lim Kent Phang", currency: "MYR" },
  { _id: "C000002", name: "Lok Lai Leng", currency: "MYR" },
  { _id: "C000003", name: "Ali Binti Akau", currency: "MYR" },
]);

//insert Records at dashboards
db.dashboards.insertMany([
  { _id: "C000001", fields: ["shipments", "status", "markings", "goodsName"] },
  { _id: "C000002", fields: ["shipments", "status"] },
  { _id: "C000003", fields: ["shipments", "status", "volume"] },
]);

//Alerts Demo TTL at alerts
db.alerts.insertMany([
  {
    _id: "C000001",
    recipients: ["kentphang@example.com"],
    expiresAt: new Date(Date.now() + 60000),
  },
  {
    _id: "C000002",
    recipients: ["leng@example.com"],
    expiresAt: new Date(Date.now() + 120000),
  },
  {
    _id: "C000003",
    recipients: ["ali@example.com"],
    expiresAt: new Date(Date.now() + 60000),
  },
]);

//Insert Records at ui_configs
db.ui_configs.insertMany([
  {
    _id: "C000001",
    fontName: "Times New Roman",
    fontSize: 18,
    colorScheme: "dark",
    preferredLanguage: "en",
  },
  {
    _id: "C000002",
    fontName: "Abadi",
    fontSize: 16,
    colorScheme: "light",
    preferredLanguage: "ms",
  },
  {
    _id: "C000003",
    fontName: "Roboto",
    fontSize: 17,
    colorScheme: "light",
    preferredLanguage: "ms",
  },
]);

//Read merged profile with /profile/:id endpoint
db.customers
  .aggregate([
    { $match: { _id: "C000001" } },

    {
      $lookup: {
        from: "dashboards",
        localField: "_id",
        foreignField: "_id",
        as: "dashboard",
      },
    },

    {
      $lookup: {
        from: "alerts",
        localField: "_id",
        foreignField: "_id",
        as: "alerts",
      },
    },

    {
      $lookup: {
        from: "ui_configs",
        localField: "_id",
        foreignField: "_id",
        as: "ui",
      },
    },

    {
      $project: {
        _id: 1,
        name: 1,
        currency: 1,
        dashboard: { $arrayElemAt: ["$dashboard", 0] },
        alertsCount: { $size: "$alerts" },
        ui: { $arrayElemAt: ["$ui", 0] },
      },
    },
  ])
  .pretty();

//Aggregation command to display dashboard labels and alert count
db.dashboards
  .aggregate([
    { $match: { _id: "C000002" } },

    {
      $lookup: {
        from: "alerts",
        localField: "_id",
        foreignField: "_id",
        as: "alerts",
      },
    },

    {
      $project: {
        _id: 1,
        fields: 1,
        alertCount: { $size: "$alerts" },
      },
    },
  ])
  .pretty();
