export default [
  {
    id: "708f1548-ba30-403e-a2bb-e12c85565a6p",
    code: "System",
    name: "System",
    title: "System",
    navLink: "",
    url: "",
    parent: null,
    status: 1,
    sortOrder: 7,
    privileges: {
      ACTIVE: false,
      READ: false,
      OPEN: false,
      ADD: false,
      EDIT: false,
      SEARCH: false,
      DELETE: false
    },
    resAttributes: {
      VLAYOUT_ICON: "BecoxySetting",
      ISBOOKMARKED: "1"
    },
    children: [
      {
        code: "User",
        id: "User",
        name: "User",
        navLink: "/system/user",
        parent: null,
        privileges: {
          ACTIVE: false,
          READ: false,
          OPEN: false,
          ADD: false,
          EDIT: false,
          SEARCH: false,
          DELETE: false
        },
        resAttributes: {
          ISBOOKMARKED: "1",
          VLAYOUT_ICON: "Circle"
        },
        sortOrder: 1,
        status: 1,
        title: "User",
        url: "/system/user"
      },
      {
        code: "Permission",
        id: "Permission",
        name: "Permission",
        navLink: "/system/permission",
        parent: null,
        privileges: {
          ACTIVE: false,
          READ: false,
          OPEN: false,
          ADD: false,
          EDIT: false,
          SEARCH: false,
          DELETE: false
        },
        resAttributes: {
          ISBOOKMARKED: "1",
          VLAYOUT_ICON: "Circle"
        },
        sortOrder: 1,
        status: 1,
        title: "Permission",
        url: "/system/permission"
      },
      {
        code: "Connect",
        id: "Connect",
        name: "Connect",
        navLink: "/system/connect",
        parent: null,
        privileges: {
          ACTIVE: false,
          READ: false,
          OPEN: false,
          ADD: false,
          EDIT: false,
          SEARCH: false,
          DELETE: false
        },
        resAttributes: {
          ISBOOKMARKED: "1",
          VLAYOUT_ICON: "Circle"
        },
        sortOrder: 1,
        status: 1,
        title: "Connect",
        url: "/system/connect"
      }
    ]
  }
]
