import { useRef, useState, useEffect } from "react";
import axios from 'axios';
import updatedCharacter from '../assets/images/updated-character.png'
import blurShadow from '../assets/images/blur-shadow.png'
import userAvatar from '../assets/images/user-avatar.png'
import refreshArrow from '../assets/images/refresh-arrow.png'
import sendIcon from '../assets/images/send-icon.png'
import chatbotCharacterUpdated from '../assets/images/chatbot-character-updated.png'
import Markdown from "react-markdown";

const ChatBot = () => {
    const welcomeChatbot = useRef<HTMLDivElement>(null);
    const chatbotTitle = useRef<HTMLDivElement>(null);
    const chatbotModalHeader = useRef<HTMLDivElement>(null);
    const chatbotModalBody = useRef<HTMLDivElement>(null);
    const chatbotModaFooterWrapper = useRef<HTMLDivElement>(null);
    const chatMessagesRef = useRef<HTMLDivElement>(null);
    const lastBotMessageRef = useRef<HTMLDivElement>(null);
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [chatLog, setChatLog] = useState<{ type: "user" | "bot"; text: string; time: string }[]>([]);
    const suggestionsRef = useRef<HTMLDivElement>(null);
    const sessionId = localStorage.getItem('sessionId');

    const chatbotWelcome = () => {
        setTimeout(() => {
            welcomeChatbot.current?.classList.add("show");

            setTimeout(() => {
                welcomeChatbot.current?.classList.remove("show");
                welcomeChatbot.current?.classList.add("d-none");

                chatbotModalHeader.current?.classList.remove("border-0");
                chatbotTitle.current?.classList.add("show");
                chatbotModalBody.current?.classList.remove("fade", "d-none");
                chatbotModaFooterWrapper.current?.classList.remove("fade", "d-none");
            }, 3000);
        }, 800);
    };

    useEffect(() => {
        if (lastBotMessageRef.current) {
            lastBotMessageRef.current.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [chatLog]);

    const handleRefresh = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setChatLog([]);
        const newSessionId =
            "session-" + Math.random().toString(36).substr(2, 9);
        localStorage.setItem("sessionId", newSessionId);
    }


    const sendMessage = async (text?: string) => {
        let chatText = text ? text : message.trim()
        if (!chatText) return;
        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Add user message to chat log
        setChatLog((prev) => [
            ...prev,
            { type: 'user', text: chatText, time: currentTime },
        ]);

        setIsLoading(true)
        setMessage("");
        let full_url = `${import.meta.env.VITE_BASE_URL}/api/askKNpc`;
        try {
            const { data } = await axios.post(full_url, {
                message: chatText,
                session_id: sessionId,
            });

            const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            setChatLog((prev) => [
                ...prev,
                { type: 'bot', text: data.response || "Sorry, I didn't catch that.", time: botTime },
            ]);
        } catch (error) {
            console.error("API call failed:", error);
            const errorTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            setChatLog((prev) => [
                ...prev,
                { type: 'bot', text: "Oops! Something went wrong. Please try again.", time: errorTime },
            ]);
        }
        finally {
            setIsLoading(false)
        }
    };


    useEffect(() => {
        chatMessagesRef.current?.scrollTo({ top: chatMessagesRef.current.scrollHeight, behavior: "smooth" });
    }, [chatLog]);

    // Horizontal drag scroll (for suggestions)
    useEffect(() => {
        const outer = suggestionsRef.current;
        if (!outer) return;

        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        const onMouseDown = (e: MouseEvent) => {
            isDown = true;
            outer.classList.add("dragging");
            startX = e.pageX - outer.getBoundingClientRect().left;
            scrollLeft = outer.scrollLeft;
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - outer.getBoundingClientRect().left;
            const walk = (x - startX) * 1.5;
            outer.scrollLeft = scrollLeft - walk;
        };

        const onMouseUp = () => {
            isDown = false;
            outer.classList.remove("dragging");
        };

        const onTouchStart = (e: TouchEvent) => {
            isDown = true;
            startX = e.touches[0].pageX - outer.getBoundingClientRect().left;
            scrollLeft = outer.scrollLeft;
        };

        const onTouchMove = (e: TouchEvent) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - outer.getBoundingClientRect().left;
            const walk = (x - startX) * 1.5;
            outer.scrollLeft = scrollLeft - walk;
        };

        const onTouchEnd = () => {
            isDown = false;
        };

        outer.addEventListener("mousedown", onMouseDown);
        outer.addEventListener("mousemove", onMouseMove);
        outer.addEventListener("mouseup", onMouseUp);
        outer.addEventListener("mouseleave", onMouseUp);
        outer.addEventListener("touchstart", onTouchStart);
        outer.addEventListener("touchmove", onTouchMove);
        outer.addEventListener("touchend", onTouchEnd);

        return () => {
            outer.removeEventListener("mousedown", onMouseDown);
            outer.removeEventListener("mousemove", onMouseMove);
            outer.removeEventListener("mouseup", onMouseUp);
            outer.removeEventListener("mouseleave", onMouseUp);
            outer.removeEventListener("touchstart", onTouchStart);
            outer.removeEventListener("touchmove", onTouchMove);
            outer.removeEventListener("touchend", onTouchEnd);
        };
    }, []);

    const renderLoading = () => (
        <div className="chat-message-wrapper d-flex justify-content-start align-items-start">
            <div className="message-user-img">
                <img src={updatedCharacter} alt="Bot" />
            </div>
            <div className="chat-message bot-message" >
                <div className="d-flex justify-content-center align-items-center h-100 ">
                    <div className="loader">
                        <span />
                        <span />
                        <span />
                    </div>
                </div>
            </div>
        </div>
    )


    return (
        <>
            <div className="modal fade chatbot-modal" id="chatbotModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div ref={chatbotModalHeader} className="modal-header border-0">
                            <div ref={chatbotTitle} className="chatbox-title d-flex fade">
                                <div className="user-img">
                                    <img src={updatedCharacter} alt="Bot" />
                                </div>
                                <h5 className="modal-title">DataBot</h5>
                            </div>
                            <button className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                        </div>

                        <div ref={welcomeChatbot} className="welcome-chatbot fade">
                            <img src={blurShadow} />
                            <div className="welcome-section-content">
                                <h4>Welcome to NCP AI</h4>
                                <p>Innovate. Collaborate. Compete. Get started by exploring the event details or ask me anything!</p>
                            </div>
                        </div>

                        <div ref={chatbotModalBody} className="modal-body fade d-none">
                            <div className="chat-message-wrapper d-flex">
                                <div className="message-user-img">
                                    <img src={updatedCharacter} alt="Bot" />
                                </div>
                                <div className="chat-message bot-message">
                                    <div className="d-flex justify-content-center align-items-center h-100 d-none">
                                        <div className="loader">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                    Hello! How can I assist you today?
                                    {/* <span className="time d-block">12:00pm</span> */}
                                </div>
                            </div>
                            <div id="chatMessages" ref={chatMessagesRef}>
                                {chatLog.map((msg, i) => {
                                    const isLastBotMessage = i === chatLog.length - 1;
                                    return (
                                        <div
                                            key={i}
                                            className={`chat-message-wrapper d-flex ${msg.type === "user" ? "justify-content-end" : "justify-content-start"
                                                } align-items-start`}
                                            ref={isLastBotMessage ? lastBotMessageRef : null}
                                        >
                                            {msg.type === "bot" && (
                                                <div className="message-user-img">
                                                    <img src={updatedCharacter} alt="Bot" />
                                                </div>
                                            )}
                                            <div className={`chat-message ${msg.type}-message`}>
                                                <div className="d-flex justify-content-center align-items-center h-100 d-none">
                                                    <div className="loader">
                                                        <span></span>
                                                        <span></span>
                                                        <span></span>
                                                    </div>
                                                </div>
                                                <Markdown>{msg.text}</Markdown>
                                                {/* <span className="d-block time">{msg.time}</span> */}
                                            </div>
                                            {msg.type === "user" && (
                                                <div className="message-user-img">
                                                    <img src={userAvatar} alt="User" />
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                                {isLoading && renderLoading()}
                            </div>
                        </div>

                        <div ref={chatbotModaFooterWrapper} className="modal-footer-wrapper fade d-none">
                            <div className="suggestions" ref={suggestionsRef}>
                                {["Event Information 📅", "Registration Assistance 📝", "Hackathon Schedule ⏳", "FAQ ❓", "Contact Support 📞"].map((text, index) => (
                                    <span className="suggestion" key={index} onClick={() => sendMessage(text)}>{text}</span>
                                ))}
                            </div>
                            <div className="modal-footer p-0">
                                <div className="input-box-wrapper">
                                    <a onClick={(e) => handleRefresh(e)}
                                        href='#'>
                                        <img src={refreshArrow} alt="refresh" />
                                    </a>
                                    <input
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                        className="chatInput-box form-control"
                                        type="text"
                                        placeholder="Ask DataBot"
                                    />
                                </div>
                                <button onClick={() => sendMessage()} className="btn btn-primary ms-2" type="button">
                                    <img src={sendIcon} alt="send" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                onClick={chatbotWelcome}
                className="dataBot btn chatbot-toggle"
                data-bs-toggle="modal"
                data-bs-target="#chatbotModal"
            >
                <a href="#">DataBot</a>
                <img src={chatbotCharacterUpdated} alt="chatbot" />
            </div>
        </>
    );
};

export default ChatBot;
