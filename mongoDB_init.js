//This is Mongosh Script//
//Run In Mongosh or paste command below//

//Create DB Scripts
/*********************************************************************************** */
use tgts_tracker

//Create Collections

//customers collection wiht  JSON schema validation
db.createCollection("customers") 

//dashboards Collection 
db.createCollection("dashboards", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["_id", "fields"],
      properties : {
        _id: { bsonType: "string" },
        fields: {
          bsonType: "array",
          minItems: 1,
          items: {
            enum: ["shipments","status","markings","goodsName","volume"]
          }
        }
      }
    }
  },
  validationLevel: "strict"
}) 

//alerts collection
db.createCollection("alerts") 

//ui_configs collection
db.createCollection("ui_configs") 


//TTL index on alerts
db.alerts.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })


/**********************************************************************************/