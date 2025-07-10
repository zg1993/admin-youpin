import request from "@/router/axios";

export function uploadFile(data) {
  return request({
    url: "/api/blade-resource/oss/endpoint/put-file",
    method: "post",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
