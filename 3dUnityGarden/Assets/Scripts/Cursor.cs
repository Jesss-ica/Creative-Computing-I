using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UIElements;

public class Cursor : MonoBehaviour
{
    private Plot _selectedObject;
    public bool selected = false;

    private void Update()
    {
        if (!selected)
        {
            SelectPlot();
            return;
        }

        if (Input.GetKeyDown(KeyCode.Space))
        {
            selected = false;
            return;
        }

        if (Input.GetKeyDown(KeyCode.D))
        {
            _selectedObject.Cycle();
            return;
        }
    }

    void SelectPlot()
    {
        if (_selectedObject == null) { return; };

        if (Input.GetKeyDown(KeyCode.Space)){
            selected = true;
        }
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other.gameObject.GetComponent<Plot>() == null) { return; }

        if (_selectedObject != null) { _selectedObject.SetMarker(false); }
        _selectedObject = other.GetComponent<Plot>();
        _selectedObject.SetMarker(true);
    }

    private void OnTriggerExit(Collider other)
    {
        if (other.gameObject.GetComponent<Plot>() == null) { return; }


        if (other.gameObject != _selectedObject) { return; }

        _selectedObject.SetMarker(false);
        _selectedObject = null;
    }
}
