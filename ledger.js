// ORIGINAL FREECODECAMP LAB CODE
// //  const equipmentLedger = {
//   1: {
//     type: "PC",
//     status: "CheckedOut",
//     borrower: { name: "John Smith", email: "john@acme.org" },
//     dueDate: "11/30/2025",
//   },

//   2: {
//     type: "Laptop",
//     status: "CheckedIn",
//     borrower: { name: "", email: "" },
//     dueDate: "",
//   },

//   3: {
//     type: "Laptop",
//     status: "CheckedOut",
//     borrower: { name: "Jane Doe", email: "jane@acme.org" },
//     dueDate: "10/31/2025",
//   },

//   4: {
//     type: "iPad",
//     status: "CheckedIn",
//     borrower: { name: "", email: "" },
//     dueDate: "",
//   },
// };

// function serializeLedger(ledger) {
//   return JSON.stringify(ledger);
// }

// function loadLedger(ledger) {
//   return JSON.parse(ledger);
// }

// function checkoutDevice(ledger, assetTag, borrower) {
//   const updatedLedger = loadLedger(serializeLedger(ledger));
//   if (!Object.hasOwn(updatedLedger, assetTag)) {
//     return { ledger: updatedLedger, message: `${assetTag} not found.` };
//   }
//   if (updatedLedger[assetTag].status === "CheckedOut") {
//     return {
//       ledger: updatedLedger,
//       message: `Device with asset tag ${assetTag} is already checked out.`,
//     };
//   }

//   updatedLedger[assetTag].borrower.name = borrower.name;
//   updatedLedger[assetTag].borrower.email = borrower.email;
//   updatedLedger[assetTag].status = "CheckedOut";

//   return {
//     ledger: updatedLedger,
//     message: `Device ${assetTag} checked out to ${borrower.name}.`,
//   };
// }

// function checkinDevice(ledger, assetTag) {
//   const updatedLedger = loadLedger(serializeLedger(ledger));
//   if (!Object.hasOwn(updatedLedger, assetTag)) {
//     return { ledger: updatedLedger, message: `${assetTag} not found.` };
//   }
//   updatedLedger[assetTag].borrower.name = "";
//   updatedLedger[assetTag].borrower.email = "";
//   updatedLedger[assetTag].dueDate = "";
//   updatedLedger[assetTag].status = "CheckedIn";

//   return {
//     ledger: updatedLedger,
//     message: `Device ${assetTag} checked in.`,
//   };
// }

// function toComparableNumber(dateStr) {
//   const parts = dateStr.split("/");
//   const month = parts[0];
//   const day = parts[1];
//   const year = parts[2];

//   return year * 10000 + month * 100 + Number(day);
// }

// function listOverdueDevices(ledger, today) {
//   const todayNumber = toComparableNumber(today);
//   const overdueDevices = [];

//   for (const assetTag in ledger) {
//     if (Object.hasOwn(ledger, assetTag)) {
//       const device = ledger[assetTag];

//       if (device.status === "CheckedOut" && device.dueDate !== "") {
//         const dueNumber = toComparableNumber(device.dueDate);
//         if (todayNumber > dueNumber) {
//           overdueDevices.push(device);
//         }
//       }
//     }
//   }

//   for (let i = 0; i < overdueDevices.length; i++) {
//     for (let j = 0; j < overdueDevices.length - 1 - i; j++) {
//       const currentIndexDueDateNumber = toComparableNumber(
//         overdueDevices[j].dueDate,
//       );
//       const nextIndexDueDateNumber = toComparableNumber(
//         overdueDevices[j + 1].dueDate,
//       );
//       if (currentIndexDueDateNumber > nextIndexDueDateNumber) {
//         const temp = overdueDevices[j];
//         overdueDevices[j] = overdueDevices[j + 1];
//         overdueDevices[j + 1] = temp;
//       }
//     }
//   }

//   return overdueDevices;
// }

// REFACTORED CODE

const equipmentLedger = {
  1: {
    type: "PC",
    status: "CheckedOut",
    borrower: { name: "John Smith", email: "john@acme.org" },
    dueDate: "11/30/2025",
  },
  2: {
    type: "Laptop",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
  3: {
    type: "Laptop",
    status: "CheckedOut",
    borrower: { name: "Jane Doe", email: "jane@acme.org" },
    dueDate: "10/31/2025",
  },
  4: {
    type: "iPad",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
};

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(ledger) {
  return JSON.parse(ledger);
}

function checkoutDevice(ledger, assetTag, borrower, dueDate = "") {
  const updatedLedger = loadLedger(serializeLedger(ledger));
  if (!Object.hasOwn(updatedLedger, assetTag)) {
    return { ledger: updatedLedger, message: `Asset #${assetTag} not found.` };
  }
  if (updatedLedger[assetTag].status === "CheckedOut") {
    return {
      ledger: updatedLedger,
      message: `Device #${assetTag} is already checked out.`,
    };
  }

  updatedLedger[assetTag].borrower.name = borrower.name;
  updatedLedger[assetTag].borrower.email = borrower.email;
  updatedLedger[assetTag].dueDate = dueDate;
  updatedLedger[assetTag].status = "CheckedOut";

  return {
    ledger: updatedLedger,
    message: `Device #${assetTag} checked out to ${borrower.name}.`,
  };
}

function checkinDevice(ledger, assetTag) {
  const updatedLedger = loadLedger(serializeLedger(ledger));
  if (!Object.hasOwn(updatedLedger, assetTag)) {
    return { ledger: updatedLedger, message: `Asset #${assetTag} not found.` };
  }
  updatedLedger[assetTag].borrower.name = "";
  updatedLedger[assetTag].borrower.email = "";
  updatedLedger[assetTag].dueDate = "";
  updatedLedger[assetTag].status = "CheckedIn";

  return {
    ledger: updatedLedger,
    message: `Device #${assetTag} checked in and available.`,
  };
}

function addDevice(ledger, assetTag, type) {
  const updatedLedger = loadLedger(serializeLedger(ledger));
  const cleanTag = String(assetTag).trim();
  const cleanType = String(type).trim();

  if (!cleanTag) {
    return { ledger: updatedLedger, message: "Asset tag is required." };
  }
  if (!cleanType) {
    return { ledger: updatedLedger, message: "Device type is required." };
  }
  if (Object.hasOwn(updatedLedger, cleanTag)) {
    return {
      ledger: updatedLedger,
      message: `Asset #${cleanTag} already exists.`,
    };
  }

  updatedLedger[cleanTag] = {
    type: cleanType,
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  };

  return {
    ledger: updatedLedger,
    message: `Added #${cleanTag} (${cleanType}) to inventory.`,
  };
}

function toComparableNumber(dateStr) {
  const parts = dateStr.split("/");
  const month = parts[0];
  const day = parts[1];
  const year = parts[2];

  return year * 10000 + month * 100 + Number(day);
}

function listOverdueDevices(ledger, today) {
  const todayNumber = toComparableNumber(today);
  const overdueDevices = [];

  for (const assetTag in ledger) {
    if (Object.hasOwn(ledger, assetTag)) {
      const device = ledger[assetTag];

      if (device.status === "CheckedOut" && device.dueDate !== "") {
        const dueNumber = toComparableNumber(device.dueDate);
        if (todayNumber > dueNumber) {
          overdueDevices.push({ assetTag, ...device });
        }
      }
    }
  }

  for (let i = 0; i < overdueDevices.length; i++) {
    for (let j = 0; j < overdueDevices.length - 1 - i; j++) {
      const currentIndexDueDateNumber = toComparableNumber(
        overdueDevices[j].dueDate,
      );
      const nextIndexDueDateNumber = toComparableNumber(
        overdueDevices[j + 1].dueDate,
      );
      if (currentIndexDueDateNumber > nextIndexDueDateNumber) {
        const temp = overdueDevices[j];
        overdueDevices[j] = overdueDevices[j + 1];
        overdueDevices[j + 1] = temp;
      }
    }
  }

  return overdueDevices;
}
