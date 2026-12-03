import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

type Message = {
  message: string;
  sender: string;
  chatId: string;
};

type UploadDocumentData = {
  file: File;
  userPrompt: string;
  chatId: string;
  sender: string;
};

type MessagesApiState = {
  messages: Message[];
  message: Message | null;
  status: "idle" | "loading" | "failed";
  error: string | null;
};

const initialState: MessagesApiState = {
  messages: [],
  message: null,
  status: "idle",
  error: null,
};

type Data = {
  url: string;
};

const attachAuthToken = () => {
  const storedUserInfo = localStorage.getItem("userInfo");
  const token = storedUserInfo ? JSON.parse(storedUserInfo).data : null;
  axiosInstance.defaults.headers["x-auth-token"] = token;
};

export const getMessages = createAsyncThunk("messages", async (data: Data) => {
  attachAuthToken();

  const response = await axiosInstance.get(`/chat/messages/${data.url}`);
  const resData = response.data.data;
  return resData;
});

export const sendMessage = createAsyncThunk(
  "sendMessage",
  async (data: Message) => {
    attachAuthToken();
    const response = await axiosInstance.post("/chat/send", data);
    const resData = response.data.data;
    return resData;
  }
);

export const uploadDocument = createAsyncThunk(
  "uploadDocument",
  async (data: UploadDocumentData) => {
    attachAuthToken();

    const formData = new FormData();
    formData.append("document", data.file);
    formData.append("userPrompt", data.userPrompt);
    formData.append("chatId", data.chatId);
    formData.append("sender", data.sender);

    const response = await axiosInstance.post(
      "/chat/upload-document",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data.data;
  }
);

export const deleteChat = createAsyncThunk(
  "deleteChat",
  async (chatId: string) => {
    attachAuthToken();
    const response = await axiosInstance.delete(
      `/chat/messages/${encodeURIComponent(chatId)}`
    );
    return response.data;
  }
);

const messagesSlice = createSlice({
  name: "message",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMessages.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Getting Messages failed";
      })
      .addCase(getMessages.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        getMessages.fulfilled,
        (state, action: PayloadAction<Message[]>) => {
          state.status = "idle";
          state.messages = action.payload;
        }
      )
      .addCase(sendMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Send Failed";
      })
      .addCase(sendMessage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        sendMessage.fulfilled,
        (state, action: PayloadAction<Message>) => {
          state.status = "idle";
          state.message = action.payload;
        }
      )
      .addCase(uploadDocument.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Upload Failed";
      })
      .addCase(uploadDocument.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(uploadDocument.fulfilled, (state) => {
        state.status = "idle";
      })
      .addCase(deleteChat.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Delete Chat Failed";
      })
      .addCase(deleteChat.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteChat.fulfilled, (state) => {
        state.status = "idle";
        state.messages = [];
        state.message = null;
      });
  },
});

export default messagesSlice.reducer;