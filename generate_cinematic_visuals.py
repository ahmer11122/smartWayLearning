import os
from PIL import Image, ImageDraw, ImageFont

os.makedirs('public/assets/visuals', exist_ok=True)

# Load clean fonts
font_title = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 36)
font_sub = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
font_card_title = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
font_badge = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
font_body = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15)
font_bold = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
font_ui_sm = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
font_ui_bold = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)

def draw_pill(draw, text, font, text_color, bg_color, x, y, min_width=110, height=34, radius=8, outline=None, width=1):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    w = max(min_width, tw + 34)
    h = height
    # Mathematically centered text
    tx = x + (w - tw) / 2 - bbox[0]
    ty = y + (h - th) / 2 - bbox[1]
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=bg_color, outline=outline, width=width)
    draw.text((tx, ty), text, fill=text_color, font=font)
    return x + w, y + h

def draw_pill_right(draw, text, font, text_color, bg_color, right_x, y, min_width=110, height=34, radius=8, outline=None, width=1):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    w = max(min_width, tw + 34)
    h = height
    x = right_x - w
    # Mathematically centered text
    tx = x + (w - tw) / 2 - bbox[0]
    ty = y + (h - th) / 2 - bbox[1]
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=bg_color, outline=outline, width=width)
    draw.text((tx, ty), text, fill=text_color, font=font)
    return x, y + h

def draw_wrapped_text(draw, text, font, color, x, y, max_width, line_spacing=22):
    words = text.split()
    lines = []
    current_line = []
    for word in words:
        test_line = ' '.join(current_line + [word])
        bbox = draw.textbbox((0, 0), test_line, font=font)
        if (bbox[2] - bbox[0]) <= max_width:
            current_line.append(word)
        else:
            if current_line:
                lines.append(' '.join(current_line))
            current_line = [word]
    if current_line:
        lines.append(' '.join(current_line))
        
    curr_y = y
    for line in lines:
        draw.text((x, curr_y), line, fill=color, font=font)
        curr_y += line_spacing
    return curr_y

# 1. MT5 LOGIN STEPS CINEMATIC
def generate_mt5_login_cinematic():
    W, H = 1400, 840
    img = Image.new('RGB', (W, H), (10, 20, 38))
    draw = ImageDraw.Draw(img)
    
    # Outer frame
    draw.rounded_rectangle([25, 25, W - 25, H - 25], radius=24, fill=(15, 27, 49), outline=(14, 165, 233), width=2)
    draw.text((55, 48), 'MetaTrader 5 (MT5) Account Login Guide', fill=(255, 255, 255), font=font_title)
    draw.text((55, 96), 'Step-by-Step Visual Process to Connect Your Broker Account', fill=(56, 189, 248), font=font_sub)
    
    steps = [
        {
            'num': '1', 'sign': 'APP', 'title': '1. Open MT5 App',
            'desc': 'Download and launch MT5 on your mobile phone or PC.',
            'mockup_type': 'app'
        },
        {
            'num': '2', 'sign': 'MENU', 'title': '2. Manage Accounts',
            'desc': 'Tap menu icon (top-left) and select Manage Accounts.',
            'mockup_type': 'menu'
        },
        {
            'num': '3', 'sign': 'PLUS (+)', 'title': '3. Tap Plus (+) Icon',
            'desc': 'Click the plus (+) sign at the top-right corner to add account.',
            'mockup_type': 'plus'
        },
        {
            'num': '4', 'sign': 'SEARCH', 'title': '4. Search Broker',
            'desc': 'Type your broker name and select the official entity.',
            'mockup_type': 'search'
        },
        {
            'num': '5', 'sign': 'LOGIN', 'title': '5. Login & Password',
            'desc': 'Enter your Trading Account ID and Master Password accurately.',
            'mockup_type': 'creds'
        },
        {
            'num': '6', 'sign': 'SERVER', 'title': '6. Server & Sign In',
            'desc': 'Pick the exact Live/Demo server and tap the Sign In button.',
            'mockup_type': 'server'
        },
    ]
    
    cols = 3
    card_w = (W - 110 - (cols - 1) * 25) // cols
    card_h = 285
    
    for i, s in enumerate(steps):
        row = i // cols
        col = i % cols
        x0 = 55 + col * (card_w + 25)
        y0 = 150 + row * (card_h + 25)
        x1 = x0 + card_w
        y1 = y0 + card_h
        
        # Card body
        draw.rounded_rectangle([x0, y0, x1, y1], radius=16, fill=(21, 35, 60), outline=(45, 95, 160), width=1)
        
        # Header Row: Generous, centered STEP pill on left
        draw_pill(draw, f'STEP {s["num"]}', font_badge, (255, 255, 255), (14, 165, 233), x0 + 18, y0 + 16, min_width=105, height=32, radius=8)
        
        # Header Row: Generous, centered SIGN pill on right
        draw_pill_right(draw, s['sign'], font_badge, (56, 189, 248), (28, 52, 90), x1 - 18, y0 + 16, min_width=105, height=32, radius=8, outline=(56, 189, 248))
        
        # Title
        draw.text((x0 + 18, y0 + 64), s['title'], fill=(255, 255, 255), font=font_card_title)
        
        # Description
        draw_wrapped_text(draw, s['desc'], font_body, (180, 205, 235), x0 + 18, y0 + 98, max_width=card_w - 36, line_spacing=22)
        
        # Visual UI Element / Sign Mockup at Bottom of Card
        my0 = y0 + 165
        my1 = y1 - 16
        draw.rounded_rectangle([x0 + 18, my0, x1 - 18, my1], radius=10, fill=(13, 23, 42), outline=(38, 70, 115), width=1)
        
        mx = x0 + 28
        my = my0 + 14
        
        if s['mockup_type'] == 'app':
            # App icon box + status
            draw.rounded_rectangle([mx, my0 + 12, mx + 42, my0 + 54], radius=8, fill=(14, 165, 233))
            draw.text((mx + 7, my0 + 22), 'MT5', fill=(255, 255, 255), font=font_ui_bold)
            draw.text((mx + 54, my0 + 16), 'MetaTrader 5 Mobile App', fill=(255, 255, 255), font=font_ui_bold)
            draw.text((mx + 54, my0 + 38), 'Tap app icon on phone screen', fill=(148, 163, 184), font=font_ui_sm)
            
        elif s['mockup_type'] == 'menu':
            # Hamburger icon + Manage accounts item
            draw.rounded_rectangle([mx, my0 + 12, mx + 38, my0 + 54], radius=8, fill=(30, 58, 100))
            # 3 lines of hamburger
            draw.line([mx + 10, my0 + 24, mx + 28, my0 + 24], fill=(255, 255, 255), width=3)
            draw.line([mx + 10, my0 + 33, mx + 28, my0 + 33], fill=(255, 255, 255), width=3)
            draw.line([mx + 10, my0 + 42, mx + 28, my0 + 42], fill=(255, 255, 255), width=3)
            draw.text((mx + 50, my0 + 16), 'Manage Accounts', fill=(56, 189, 248), font=font_ui_bold)
            draw.text((mx + 50, my0 + 38), 'Open main sidebar menu', fill=(148, 163, 184), font=font_ui_sm)
            
        elif s['mockup_type'] == 'plus':
            # Plus icon button
            draw.rounded_rectangle([mx, my0 + 12, mx + 42, my0 + 54], radius=8, fill=(16, 185, 129))
            draw.line([mx + 21, my0 + 21, mx + 21, my0 + 45], fill=(255, 255, 255), width=4)
            draw.line([mx + 9, my0 + 33, mx + 33, my0 + 33], fill=(255, 255, 255), width=4)
            draw.text((mx + 54, my0 + 16), 'Tap (+) Plus Sign Button', fill=(255, 255, 255), font=font_ui_bold)
            draw.text((mx + 54, my0 + 38), 'Located at top-right corner', fill=(148, 163, 184), font=font_ui_sm)
            
        elif s['mockup_type'] == 'search':
            # Search input bar
            draw.rounded_rectangle([mx, my0 + 16, x1 - 28, my0 + 52], radius=6, fill=(20, 36, 62), outline=(56, 189, 248), width=1)
            draw.text((mx + 12, my0 + 24), 'Search broker name...', fill=(148, 163, 184), font=font_ui_sm)
            draw_pill(draw, 'FIND', font_ui_bold, (255, 255, 255), (14, 165, 233), x1 - 100, my0 + 20, min_width=62, height=26, radius=4)
            
        elif s['mockup_type'] == 'creds':
            # Login and password fields
            draw.text((mx, my0 + 16), 'Login ID:  10928374', fill=(255, 255, 255), font=font_ui_bold)
            draw.text((mx, my0 + 38), 'Password:  ● ● ● ● ● ● ● ●', fill=(56, 189, 248), font=font_ui_bold)
            
        elif s['mockup_type'] == 'server':
            # Server selection & Sign In
            draw.text((mx, my0 + 16), 'Server: Broker-Real01', fill=(255, 255, 255), font=font_ui_bold)
            draw_pill(draw, 'Sign In', font_ui_bold, (255, 255, 255), (16, 185, 129), x1 - 110, my0 + 20, min_width=72, height=28, radius=6)
            
    img.save('public/assets/visuals/mt5-login-steps-cinematic.webp', 'WEBP', quality=95)
    print('Generated mt5-login-steps-cinematic.webp successfully')

# 2. MT5 TRADING WORKFLOW
def generate_mt5_workflow_cinematic():
    W, H = 1400, 780
    img = Image.new('RGB', (W, H), (10, 20, 38))
    draw = ImageDraw.Draw(img)
    
    draw.rounded_rectangle([25, 25, W - 25, H - 25], radius=24, fill=(15, 27, 49), outline=(14, 165, 233), width=2)
    draw.text((55, 48), 'MetaTrader 5 (MT5) Execution Flow', fill=(255, 255, 255), font=font_title)
    draw.text((55, 96), '4-Step Process to Execute New Trades on Mobile MT5', fill=(56, 189, 248), font=font_sub)
    
    steps = [
        {
            'num': '1', 'title': 'Quotes Tab', 'color': (14, 165, 233), 'bg': (17, 34, 58),
            'action': 'Select Currency Pair',
            'mockup': ('EUR/USD', 'Bid: 1.0850  Ask: 1.0852', 'Tap Trade'),
            'lines': ['Select your desired pair.', 'Tap and choose "Trade".', 'Opens order execution screen.']
        },
        {
            'num': '2', 'title': 'Lot Sizing', 'color': (245, 158, 11), 'bg': (36, 28, 18),
            'action': 'Set Position Volume',
            'mockup': ('-0.01  [ 0.01 ]  +0.01', 'Micro Lot (Safe)', '1% Risk Limit'),
            'lines': ['Set lot volume accurately.', 'Beginners must use 0.01 micro lot.', 'Never exceed 1% total capital risk.']
        },
        {
            'num': '3', 'title': 'SL & TP Levels', 'color': (34, 197, 94), 'bg': (16, 35, 24),
            'action': 'Risk & Profit Management',
            'mockup': ('SL: 1.0820 (Cap Loss)', 'TP: 1.0910 (Lock Profit)', 'Auto Exit'),
            'lines': ['Set Stop Loss (SL) to prevent loss.', 'Set Take Profit (TP) to lock gains.', 'Safe trades always have SL & TP.']
        },
        {
            'num': '4', 'title': 'Execute Order', 'color': (244, 63, 94), 'bg': (38, 20, 28),
            'action': 'Instant Market Execution',
            'mockup': ('[ SELL 1.0850 ]', '[ BUY 1.0852 ]', 'Live in Trade Tab'),
            'lines': ['Tap BUY for upward trend.', 'Tap SELL for downward trend.', 'Trade executes immediately live.']
        }
    ]
    
    n = len(steps)
    card_w = (W - 110 - (n - 1) * 24) // n
    y0 = 155
    y1 = H - 55
    
    for i, s in enumerate(steps):
        x0 = 55 + i * (card_w + 24)
        x1 = x0 + card_w
        
        draw.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=s['bg'], outline=s['color'], width=2)
        
        # Generous centered step badge (GUARANTEED NO OVERFLOW)
        draw_pill(draw, f'STEP {s["num"]}', font_badge, (255, 255, 255), s['color'], x0 + 20, y0 + 20, min_width=115, height=36, radius=10)
        
        # Title
        draw.text((x0 + 20, y0 + 74), s['title'], fill=s['color'], font=font_card_title)
        draw.text((x0 + 20, y0 + 104), s['action'], fill=(203, 213, 225), font=font_ui_bold)
        
        # UI Mockup Box
        my0 = y0 + 140
        my1 = y0 + 245
        draw.rounded_rectangle([x0 + 18, my0, x1 - 18, my1], radius=10, fill=(12, 22, 38), outline=s['color'], width=1)
        
        m_t1, m_t2, m_t3 = s['mockup']
        draw.text((x0 + 28, my0 + 14), m_t1, fill=(255, 255, 255), font=font_ui_bold)
        draw.text((x0 + 28, my0 + 44), m_t2, fill=s['color'], font=font_ui_bold)
        draw.text((x0 + 28, my0 + 74), m_t3, fill=(148, 163, 184), font=font_ui_sm)
        
        # Bullet Points
        curr_y = y0 + 270
        for line in s['lines']:
            draw.text((x0 + 20, curr_y), '•', fill=s['color'], font=font_bold)
            curr_y = draw_wrapped_text(draw, line, font_body, (226, 232, 240), x0 + 36, curr_y, max_width=card_w - 52, line_spacing=22)
            curr_y += 14
            
    img.save('public/assets/visuals/mt5-trading-workflow.webp', 'WEBP', quality=95)
    print('Generated mt5-trading-workflow.webp successfully')

# 3. TRADING ORDERS MATRIX
def generate_orders_cinematic():
    W, H = 1400, 750
    img = Image.new('RGB', (W, H), (10, 20, 38))
    draw = ImageDraw.Draw(img)
    
    draw.rounded_rectangle([25, 25, W - 25, H - 25], radius=24, fill=(15, 27, 49), outline=(14, 165, 233), width=2)
    draw.text((55, 48), 'Forex Order Types Matrix', fill=(255, 255, 255), font=font_title)
    draw.text((55, 96), 'Instant Market Orders vs Pending Limit and Stop Orders', fill=(56, 189, 248), font=font_sub)
    
    cards = [
        {
            'badge': 'INSTANT',
            'title': '1. Instant Market', 'color': (14, 165, 233), 'bg': (17, 34, 58),
            'items': [
                ('Market Buy', 'Buy immediately at live ask price.'),
                ('Market Sell', 'Sell immediately at live bid price.'),
                ('Execution', 'Instant order placement without delay.')
            ]
        },
        {
            'badge': 'LIMIT',
            'title': '2. Limit Orders', 'color': (245, 158, 11), 'bg': (36, 28, 18),
            'items': [
                ('Buy Limit', 'Placed BELOW current price for discount entry.'),
                ('Sell Limit', 'Placed ABOVE current price at high resistance.'),
                ('Goal', 'Patience to catch a better discounted price.')
            ]
        },
        {
            'badge': 'STOP',
            'title': '3. Stop Orders', 'color': (168, 85, 247), 'bg': (34, 20, 48),
            'items': [
                ('Buy Stop', 'Placed ABOVE current price on breakout.'),
                ('Sell Stop', 'Placed BELOW current price on breakdown.'),
                ('Goal', 'Ride powerful high-momentum breakouts.')
            ]
        }
    ]
    
    n = len(cards)
    card_w = (W - 110 - (n - 1) * 28) // n
    y0 = 155
    y1 = H - 55
    
    for i, c in enumerate(cards):
        x0 = 55 + i * (card_w + 28)
        x1 = x0 + card_w
        
        draw.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=c['bg'], outline=c['color'], width=2)
        draw_pill(draw, c['badge'], font_badge, (255, 255, 255), c['color'], x0 + 24, y0 + 24, min_width=115, height=34, radius=8)
        draw.text((x0 + 24, y0 + 74), c['title'], fill=c['color'], font=font_card_title)
        
        curr_y = y0 + 130
        for heading, desc in c['items']:
            draw.text((x0 + 24, curr_y), heading, fill=(255, 255, 255), font=font_bold)
            curr_y = draw_wrapped_text(draw, desc, font_body, (203, 213, 225), x0 + 24, curr_y + 26, max_width=card_w - 48, line_spacing=22)
            curr_y += 18
            
    img.save('public/assets/visuals/trading-orders-guide.webp', 'WEBP', quality=95)
    print('Generated trading-orders-guide.webp successfully')

# 4. TREND STRUCTURE
def generate_trend_cinematic():
    W, H = 1400, 750
    img = Image.new('RGB', (W, H), (10, 20, 38))
    draw = ImageDraw.Draw(img)
    
    draw.rounded_rectangle([25, 25, W - 25, H - 25], radius=24, fill=(15, 27, 49), outline=(14, 165, 233), width=2)
    draw.text((55, 48), 'Market Trend Structure & Direction', fill=(255, 255, 255), font=font_title)
    draw.text((55, 96), 'Higher Highs & Higher Lows vs Lower Highs & Lower Lows', fill=(56, 189, 248), font=font_sub)
    
    cards = [
        {
            'badge': 'UPTREND',
            'title': 'Uptrend (Bullish)', 'color': (34, 197, 94), 'bg': (16, 35, 24),
            'items': [
                ('HH: Higher High', 'Price makes a fresh peak above previous peak.'),
                ('HL: Higher Low', 'Pullbacks hold higher than previous lowest low.'),
                ('Strategy', 'Only execute BUY trades. Trend is your ally.')
            ]
        },
        {
            'badge': 'DOWNTREND',
            'title': 'Downtrend (Bearish)', 'color': (244, 63, 94), 'bg': (38, 20, 28),
            'items': [
                ('LH: Lower High', 'Rallies fail below previous market peaks.'),
                ('LL: Lower Low', 'Price plunges to fresh new lower bottoms.'),
                ('Strategy', 'Only execute SELL trades. Never fight the slide.')
            ]
        },
        {
            'badge': 'RANGE 70%',
            'title': 'Ranging (Sideways)', 'color': (14, 165, 233), 'bg': (17, 34, 58),
            'items': [
                ('Equal Highs', 'Price bounded by horizontal Resistance roof.'),
                ('Equal Lows', 'Price supported by horizontal Support floor.'),
                ('Caution', 'Market spends 70% in range. Wait for breakout.')
            ]
        }
    ]
    
    n = len(cards)
    card_w = (W - 110 - (n - 1) * 28) // n
    y0 = 155
    y1 = H - 55
    
    for i, c in enumerate(cards):
        x0 = 55 + i * (card_w + 28)
        x1 = x0 + card_w
        
        draw.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=c['bg'], outline=c['color'], width=2)
        draw_pill(draw, c['badge'], font_badge, (255, 255, 255), c['color'], x0 + 24, y0 + 24, min_width=135, height=34, radius=8)
        draw.text((x0 + 24, y0 + 74), c['title'], fill=c['color'], font=font_card_title)
        
        curr_y = y0 + 130
        for heading, desc in c['items']:
            draw.text((x0 + 24, curr_y), heading, fill=(255, 255, 255), font=font_bold)
            curr_y = draw_wrapped_text(draw, desc, font_body, (203, 213, 225), x0 + 24, curr_y + 26, max_width=card_w - 48, line_spacing=22)
            curr_y += 18
            
    img.save('public/assets/visuals/market-trend-structure.webp', 'WEBP', quality=95)
    print('Generated market-trend-structure.webp successfully')

# Run all generators
generate_mt5_login_cinematic()
generate_mt5_workflow_cinematic()
generate_orders_cinematic()
generate_trend_cinematic()
