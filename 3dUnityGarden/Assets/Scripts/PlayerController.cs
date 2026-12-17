using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerController : MonoBehaviour
{
    private GameObject _gameObject;
    private Rigidbody _rb;
    private float _moveSpeed;
    private float _turnSpeed;
    private Cursor _cursor;

    public float MoveSpeed;
    public float TurnSpeed;
    [SerializeField]
    private GameObject Cursor;

    private void Start()
    {
        _gameObject = GetComponent<GameObject>();    
        _rb = GetComponent<Rigidbody>();
        _moveSpeed = MoveSpeed;
        _turnSpeed = TurnSpeed;
        _cursor = Cursor.GetComponent<Cursor>();
    }

    private void Update()
    {
        print(_cursor.selected);
        if (_cursor.selected == true) { return; }
        Move();
        Rotate();
    }

    private void Move()
    {
        float f = 0;
        if (Input.GetKey(KeyCode.W)) {
            f = _moveSpeed;
            _rb.AddRelativeForce(new Vector3(0,0,f));
        }
    }

    private void Rotate()
    {
        float t = 0;

        if (Input.GetKey(KeyCode.A)) {
            t -= _turnSpeed;
        }
        if (Input.GetKey(KeyCode.D)) {
            t += _turnSpeed;
        }

        _rb.AddTorque(new Vector3(0,t,0));
    }
}
