import React from "react"

const ScrollToSection: React.FC = () => {
    const sectionRef = React.useRef<HTMLDivElement>(null)
    const handleScroll = () => sectionRef.current?.scrollIntoView(
        {
            behavior: "smooth",
            block: "start"
        }
    );

    return (
        <div>
            <div style={{
                textAlign: 'center',
                padding: '50px',
                backgroundColor: '#007aff',
                color: 'white',
            }}>
                <h1>Cuộn tới nội dung</h1>
                <button onClick={handleScroll} style={{
                    color: '#ff0000ff',
                    backgroundColor: 'white'
                }}>Đi tới phần nội dung</button>
            </div>
            <div>
                <p>Đây là nội dung giả lập để tạo khoảng cách trang...</p>
                <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài</p>
                <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung</p>
            </div>
            <div ref={sectionRef} style={{ marginTop: '700px', padding: '20px', backgroundColor: '#f0f0f0' }}>
                <h2>Nội dung Section</h2>
                <p>Đây là nội dung của section</p>
                <p>Thêm nội dung vào đây để kiểm tra cuộn trang.</p>
            </div>
        </div>
    )
}

export default ScrollToSection