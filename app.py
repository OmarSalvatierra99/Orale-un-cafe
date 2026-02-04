#!/usr/bin/env python3
"""
orale-un-cafe - Flask Application
Created: 2026-02-04
"""

from flask import Flask, render_template, jsonify, request, redirect, url_for, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key-change-in-production'

USERS = {
    'rene': 'rene123',
}


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/empleados', methods=['GET', 'POST'])
def empleados():
    error = None
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')
        if USERS.get(username) == password:
            session['user'] = username
            return redirect(url_for('panel'))
        error = 'Usuario o clave incorrectos.'
    return render_template('login.html', error=error)


def _is_authenticated():
    return bool(session.get('user'))


@app.route('/panel')
def panel():
    if not _is_authenticated():
        return redirect(url_for('empleados'))
    return render_template('panel.html', user=session.get('user'))


@app.route('/logout')
def logout():
    session.pop('user', None)
    return redirect(url_for('index'))


@app.route('/api/health')
def health():
    return jsonify({'status': 'ok', 'service': 'orale-un-cafe'})


if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5017))
    app.run(host='0.0.0.0', port=port, debug=True)
