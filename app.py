from flask import Flask, jsonify, render_template, request, redirect, session, send_from_directory, url_for
from datetime import datetime
from werkzeug.security import check_password_hash
from devices import DEVICES
from models import db, DeviceLog, Admin
import os
import subprocess
import platform

app = Flask(__name__, static_folder='static', static_url_path='')
app.secret_key = os.urandom(24)  # Generate a random secret key
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///monitor.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Mock user for demonstration
MOCK_USER = {
    "username": "admin",
    "password": "admin123"
}

def ping_host(host):
    """Ping a host and return True if it responds, False otherwise."""
    param = '-n' if platform.system().lower() == 'windows' else '-c'
    command = ['ping', param, '1', host]
    try:
        return subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE).returncode == 0
    except:
        return False

@app.route('/api/diagrams/devices')
def get_devices():
    """Return the list of all devices and their IP addresses."""
    return jsonify(DEVICES)

@app.route('/api/status')
def status():
    response = {}
    for name, ip in DEVICES.items():
        try:
            state = "ONLINE" if ping_host(ip) else "OFFLINE"
        except:
            state = "OFFLINE"  # Default to offline if ping fails
        response[name] = state
        try:
            log = DeviceLog(device_name=name, ip_address=ip, status=state)
            db.session.add(log)
        except:
            pass  # Skip logging if there's an error
    try:
        db.session.commit()
    except:
        db.session.rollback()
    return jsonify(response)

@app.route('/')
def index():
    return send_from_directory('static', 'index.html')

@app.route('/network.html')
def network():
    return send_from_directory('static', 'network.html')

@app.route('/api/auth/login', methods=['POST'])
def login_api():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    admin = Admin.query.filter_by(username=username).first()
    if admin and check_password_hash(admin.password_hash, password):
        session['admin'] = admin.username
        return jsonify({
            'success': True,
            'user': {'username': username}
        })
    
    return jsonify({'success': False, 'error': 'Invalid credentials'}), 401

@app.route('/api/auth/logout', methods=['POST'])
def logout_api():
    session.pop('admin', None)
    return jsonify({'success': True})

@app.route('/api/auth/status')
def auth_status():
    if 'admin' in session:
        return jsonify({
            'authenticated': True,
            'user': {'username': session['admin']}
        })
    return jsonify({'authenticated': False}), 401

@app.route('/api/network-data')
def network_data():
    """Return network data for visualization"""
    nodes = []
    edges = []
    
    # Add nodes for each device
    for name, ip in DEVICES.items():
        category = 'other'
        if 'CCTV' in name or name == 'NVR':
            category = 'cctv'
        elif 'OURSIDE' in name or 'NEXTHOPE' in name:
            category = 'isp'
        elif any(x in name for x in ['SW', 'SERVER', 'FIREWALL', 'CSP']):
            category = 'core'
            
        nodes.append({
            'id': name,
            'label': name,
            'ip': ip,
            'category': category
        })
        
        # Add edges based on network topology
        if 'CCTV' in name:
            edges.append({
                'from': 'COREPRIMARY_SW',
                'to': name
            })
            edges.append({
                'from': 'CORESECONDARY_SW',
                'to': name
            })
        elif 'NEXTHOPE' in name:
            edges.append({
                'from': f"{name.split('_')[0]}_OURSIDE",
                'to': name
            })
            
    return jsonify({
        'nodes': nodes,
        'edges': edges
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
