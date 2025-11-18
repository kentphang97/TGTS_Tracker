# TGTS Tracker – MongoDB Implementation

This project demonstrates the database design, CRUD operations, validation rules, TTL index, and aggregation pipelines required for the TGTS Tracker system. All tasks are performed using **mongosh scripts**, without the need for any backend API.

---

## 📁 Project Files

### **1. `mongoDB_init.js`**

This script is used to **set up the entire database structure**, including:

- Creating the `tgts_tracker` database
- Creating all required collections:
  - `customers`
  - `dashboards`
  - `alerts`
  - `ui_configs`
- Applying JSON Schema validation for `dashboards.fields`
- Creating the TTL index for `alerts.expiresAt`
- Inserting sample data into all collections
- Running sample aggregation queries (merged profile & dashboard summary)

**Run using:**

```bash
mongosh mongoDB_init.js
```

### **2. `mongoDB_CRUD.js`**

This script contains sample **CRUD operations** to demonstrate:

- `Create/Update` each collection by id
- `Read` a merged profile with /profile/:id endpoint.
- `Aggregation` command to display dashboard labels and alert count.
- `TTL` demo for alerts using expiresAt and TTL index
