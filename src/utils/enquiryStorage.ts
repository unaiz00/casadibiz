// Utility for persistently storing packaging enquiries and uploaded files in IndexedDB and localStorage

export interface StoredEnquiryFile {
  id: string;
  name: string;
  size: string;
  type: string;
  dataBase64?: string;
  blob?: Blob;
  uploadedAt: string;
}

export interface StoredEnquiryData {
  referenceId: string;
  createdAt: string;
  name: string;
  company?: string;
  email?: string;
  phone: string;
  website?: string;
  productCategory?: string;
  preferredMaterial?: string;
  estimatedQuantity: string;
  requiredTimeline: string;
  bestTimeToContact?: string;
  brandingRequired?: string;
  deliveryLocation?: string;
  estimatedBudget?: string;
  preferredContactMethod?: "WhatsApp" | "Call" | "Email";
  sizeDimensions?: string;
  dimensions?: {
    length?: string;
    width?: string;
    height?: string;
    unit: string;
    notes?: string;
  };
  preferredColors?: string[];
  additionalInfo?: string;
  files: StoredEnquiryFile[];
  submissionChannel?: "whatsapp" | "email" | "form";
}

const DB_NAME = "CasaDiBizDB";
const STORE_NAME = "enquiries";
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      return reject(new Error("IndexedDB is not available in this environment."));
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "referenceId" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        resolve("");
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function saveEnquiryToStorage(
  enquiry: Omit<StoredEnquiryData, "referenceId" | "createdAt"> & {
    rawFiles?: File[];
  }
): Promise<StoredEnquiryData> {
  const referenceId = `CDB-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    Math.random() * 1000
  )
    .toString()
    .padStart(3, "0")}`;
  const createdAt = new Date().toISOString();

  // Convert raw files to Base64 for persistent storage if present
  const processedFiles: StoredEnquiryFile[] = [];
  if (enquiry.rawFiles && enquiry.rawFiles.length > 0) {
    for (const file of enquiry.rawFiles) {
      let dataBase64 = "";
      try {
        dataBase64 = await fileToBase64(file);
      } catch {
        // If conversion fails, preserve file metadata
      }
      processedFiles.push({
        id: `${referenceId}-${file.name}`,
        name: file.name,
        size:
          file.size < 1024 * 1024
            ? `${(file.size / 1024).toFixed(1)} KB`
            : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: file.type || file.name.split(".").pop() || "file",
        dataBase64,
        blob: file,
        uploadedAt: createdAt,
      });
    }
  } else if (enquiry.files) {
    processedFiles.push(...enquiry.files);
  }

  const record: StoredEnquiryData = {
    ...enquiry,
    referenceId,
    createdAt,
    files: processedFiles,
  };

  // 1. Save to IndexedDB
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    // Don't save raw non-clonable functions
    const dbRecord = {
      ...record,
      files: record.files.map((f) => ({
        id: f.id,
        name: f.name,
        size: f.size,
        type: f.type,
        dataBase64: f.dataBase64,
        uploadedAt: f.uploadedAt,
      })),
    };
    store.put(dbRecord);
  } catch (err) {
    console.warn("Could not save enquiry to IndexedDB:", err);
  }

  // 2. Save latest enquiry summary to localStorage
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(
        "casa_latest_enquiry",
        JSON.stringify({
          referenceId: record.referenceId,
          createdAt: record.createdAt,
          name: record.name,
          company: record.company,
          phone: record.phone,
          productCategory: record.productCategory,
          filesCount: record.files.length,
          fileNames: record.files.map((f) => f.name),
        })
      );
    }
  } catch {
    // LocalStorage full or blocked
  }

  return record;
}
