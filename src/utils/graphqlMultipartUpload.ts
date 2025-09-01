export interface MultipartGraphQLRequest {
  query: string;
  variables: Record<string, any>;
}

export const executeMultipartGraphQL = async (
  url: string,
  { query, variables }: MultipartGraphQLRequest
): Promise<any> => {
  // Create FormData for multipart request
  const formData = new FormData();

  // Extract files and create map in the exact format Rails expects
  const fileMap: Record<string, string[]> = {};
  const files: File[] = [];

  // Process variables to extract files and build map
  const processVariables = (obj: any, path: string = ""): any => {
    if (Array.isArray(obj)) {
      return obj.map((item, index) => {
        if (item instanceof File) {
          const fileKey = files.length.toString();
          // Rails expects: ["variables.images.0"] format
          const fullPath = path
            ? `variables.${path}.${index}`
            : `variables.${index}`;
          fileMap[fileKey] = [fullPath];
          files.push(item);
          return null;
        }
        return processVariables(
          item,
          path ? `${path}.${index}` : index.toString()
        );
      });
    } else if (obj && typeof obj === "object" && !(obj instanceof File)) {
      const result: any = {};
      for (const [key, value] of Object.entries(obj)) {
        if (value instanceof File) {
          const fileKey = files.length.toString();
          const fullPath = path
            ? `variables.${path}.${key}`
            : `variables.${key}`;
          fileMap[fileKey] = [fullPath];
          files.push(value);
          result[key] = null;
        } else {
          result[key] = processVariables(value, path ? `${path}.${key}` : key);
        }
      }
      return result;
    } else if (obj instanceof File) {
      const fileKey = files.length.toString();
      const fullPath = path ? `variables.${path}` : "variables";
      fileMap[fileKey] = [fullPath];
      files.push(obj);
      return null;
    }
    return obj;
  };

  // Process variables and build file map
  const processedVariables = processVariables(variables);

  // Prepare the operations object (exactly like backend example)
  const operations = {
    query,
    variables: processedVariables,
  };

  // Add operations to FormData
  formData.append("operations", JSON.stringify(operations));

  // Add map to FormData - exactly like backend format
  if (Object.keys(fileMap).length > 0) {
    formData.append("map", JSON.stringify(fileMap));

    // Debug logging
    console.log("File map (backend format):", JSON.stringify(fileMap, null, 2));
  }

  // Add files to FormData
  files.forEach((file, index) => {
    formData.append(index.toString(), file);
  });

  // Debug logging
  console.log("Operations:", JSON.stringify(operations, null, 2));
  console.log(
    "Files:",
    files.map((f) => f.name)
  );

  // Make the request (without Content-Type header - let browser set it)
  const response = await fetch(url, {
    method: "POST",
    body: formData,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};
