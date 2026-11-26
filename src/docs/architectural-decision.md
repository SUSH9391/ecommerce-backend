### there are 2 types architecutes 
#### 1. horizontal 
#### 2. vertical
##### 1. horizontal - also known as layer based architechture
##### 2. veritical - modular

### Horizontal
##### in many beginer tutorials, you will see folders divided in by their technical role
src/
├── controllers/
│   ├── auth.controller.ts
│   ├── categories.controller.ts
│   └── products.controller.ts
├── routes/
│   ├── auth.routes.ts
│   ├── categories.routes.ts
│   └── products.routes.ts
├── services/
│   ├── auth.service.ts
│   └── ...
└── schemas/
    └── ...

##### whenever we want to build or modify a single feature (like categories), we have to jump across 4 or 5 different folders at opposite ends of the file three, when our app grows to 20+ features(product, reviews, orders, payments, coupons, acart, shipping,ect.)you end up with massive flders containing 30+ files each

### verical the production way - modular / feature-based architecture

##### if the project uses feature modules (this is the same framework used by Nestjs, angular, and this is a clean architechture) instead of orgainizing by waht a file is (a controller or a router), it organizes by what business feature it belongs to:

src/modules/
├── auth/
│   ├── auth.routes.ts       <-- The routes for auth
│   ├── auth.controller.ts   <-- The controller for auth
│   ├── auth.service.ts      <-- Business logic & DB queries
│   ├── auth.schema.ts       <-- Zod validation schemas
│   ├── auth.types.ts        <-- TypeScript types
│   └── tests/               <-- Tests specifically for auth
│
└── categories/
    ├── categories.routes.ts
    ├── categories.controller.ts
    ├── categories.service.ts
    ├── categories.schema.ts
    ├── categories.types.ts
    └── tests/

##### notice the controllers and the routers still exists they are simply placed in the specific folders according to the feature 

#### how they connect to the main app file 
##### they expose its routers and app.ts simply mounts them like lego blocks