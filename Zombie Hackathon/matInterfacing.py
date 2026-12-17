import usb.core
import usb.util
import serial
from time import sleep


def find_device(vid, pid):
    device = usb.core.find(idVendor = vid, idProduct=pid)

    if device is None:
        raise ValueError("No device found")
    return device

def open_interface(device):
    device.set_configuration()
    ep = device[0][(0,0)][0]

    return ep

def read_usb(endpoint, size):
    data = endpoint.read(size)
    return data

def write_read(x):
    arduino.write(bytes(x,'utf-8'))
    sleep(0.05)
    data = arduino.readline()
    return data

dev=find_device(0x0079,0x0011)
ep = open_interface(dev)

arduino = serial.Serial(port='COM4', baudrate=115200, timeout=.1)


data = None
step = 0
while True:
    try:
        data = dev.read(ep.bEndpointAddress,
                       ep.wMaxPacketSize)
        valArrows= write_read(str(data[5]))
        print(valArrows)


    except usb.core.USBError as e:
        data = None
        if e.args == ('Operation timed out',):
            continue
